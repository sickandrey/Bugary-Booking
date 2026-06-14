import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { format, isToday } from "date-fns";
import { it } from "date-fns/locale";
import BookingHeader from "../components/booking/BookingHeader";
import DatePicker from "../components/booking/DatePicker";
import TimeSlots from "../components/booking/TimeSlots";
import WhatsAppFAB from "../components/WhatsAppFAB";
import { Button } from "@/components/ui/button";

const MAKE_CHECK_ORARI_URL =
  "https://hook.eu1.make.com/i7dxti3v6s3xqsxeesg9bcdvbibni6hs";

function getLocalDayOfWeek(date) {
  return new Date(date).getDay();
}

// Genera slot ogni 20 minuti da HH:MM a HH:MM (escluso fine)
function generaSlot(oraInizio, oraFine) {
  const slots = [];
  const [hI, mI] = oraInizio.split(":").map(Number);
  const [hF, mF] = oraFine.split(":").map(Number);
  let minuti = hI * 60 + mI;
  const minutiFine = hF * 60 + mF;
  while (minuti < minutiFine) {
    const h = Math.floor(minuti / 60);
    const m = minuti % 60;
    slots.push(String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0"));
    minuti += 20;
  }
  return slots;
}

function generateSlotsForDay(date) {
  const dow = getLocalDayOfWeek(date);

  // Lunedì–Venerdì
  if (dow >= 1 && dow <= 5) {
    return {
      mattina: generaSlot("09:00", "13:00"),
      pomeriggio: generaSlot("14:20", "19:30"),
    };
  }

  // Sabato
  if (dow === 6) {
    return {
      mattina: generaSlot("09:00", "13:00"),
      pomeriggio: generaSlot("14:30", "19:30"),
    };
  }

  // Domenica
  if (dow === 0) {
    return {
      mattina: [],
      pomeriggio: generaSlot("14:30", "18:00"),
    };
  }

  return { mattina: [], pomeriggio: [] };
}

function getAllSlots(date) {
  const { mattina, pomeriggio } = generateSlotsForDay(date);
  return [...mattina, ...pomeriggio];
}

// Filtra gli slot passati se la data è oggi
function filtraSlotPassati(slots, date) {
  if (!isToday(date)) return slots;
  const ora = new Date();
  const minutiOra = ora.getHours() * 60 + ora.getMinutes();
  return slots.filter(function(slot) {
    const [h, m] = slot.split(":").map(Number);
    return h * 60 + m > minutiOra;
  });
}

function toOraItaliana(timestamp) {
  const dt = new Date(timestamp);
  return dt.toLocaleTimeString("it-IT", {
    timeZone: "Europe/Rome",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function estraiTimestamps(responseText) {
  const testo = responseText.trim();
  if (!testo || testo === "Accepted") return [];
  try {
    const parsed = JSON.parse(testo);
    if (Array.isArray(parsed)) return parsed.filter(Boolean);
    if (typeof parsed === "object") {
      for (const key of ["events","items","data","timestamps","slots"]) {
        if (Array.isArray(parsed[key])) return parsed[key].filter(Boolean);
      }
      if (parsed.start && parsed.start.dateTime) return [parsed.start.dateTime];
      if (parsed.dateTime) return [parsed.dateTime];
      if (parsed.start) return [parsed.start];
    }
    if (typeof parsed === "string") return [parsed];
    return [];
  } catch {
    const pulito = testo.replace(/^\[|\]$/g, "");
    if (pulito.includes(",")) {
      return pulito
        .split(",")
        .map(function(s) { return s.trim(); })
        .filter(function(s) { return s && s.includes("T"); });
    }
    if (testo.includes("T") && testo.includes(":")) return [testo];
    return [];
  }
}

export default function SelectDateTime() {
  const navigate = useNavigate();
  const urlParams = new URLSearchParams(window.location.search);
  const serviceName = urlParams.get("service") || "";
  const duration = parseInt(urlParams.get("duration") || "30");

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [slotsMattina, setSlotsMattina] = useState([]);
  const [slotsPomeriggio, setSlotsPomeriggio] = useState([]);
  const [busySlots, setBusySlots] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchAvailability = useCallback(async (date) => {
    setIsLoading(true);
    setSelectedTime(null);

    const dateStr = format(date, "yyyy-MM-dd");
    const { mattina, pomeriggio } = generateSlotsForDay(date);

    // Filtra slot passati se oggi
    const mattinaFiltrata = filtraSlotPassati(mattina, date);
    const pomerigioFiltrato = filtraSlotPassati(pomeriggio, date);
    const allSlots = [...mattinaFiltrata, ...pomerigioFiltrato];

    const urlRichiesta =
      MAKE_CHECK_ORARI_URL +
      "?dataMin=" + dateStr + "T00:00:00Z" +
      "&dataMax=" + dateStr + "T23:59:59Z";

    try {
      const response = await fetch(urlRichiesta);
      if (!response.ok) throw new Error("HTTP " + response.status);

      const responseText = await response.text();
      const impegniGoogle = estraiTimestamps(responseText);

      const slotsOccupati = allSlots.filter(function(slot) {
        return impegniGoogle.some(function(ts) {
          if (!ts || typeof ts !== "string") return false;
          return toOraItaliana(ts) === slot;
        });
      });

      const slotsLiberiMattina = mattinaFiltrata.filter(function(s) {
        return !slotsOccupati.includes(s);
      });
      const slotsLiberiPomeriggio = pomerigioFiltrato.filter(function(s) {
        return !slotsOccupati.includes(s);
      });

      setBusySlots(slotsOccupati);
      setSlotsMattina(slotsLiberiMattina);
      setSlotsPomeriggio(slotsLiberiPomeriggio);

    } catch (error) {
      console.error("Errore:", error);
      setBusySlots([]);
      setSlotsMattina(mattinaFiltrata);
      setSlotsPomeriggio(pomerigioFiltrato);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(function() {
    if (selectedDate) fetchAvailability(selectedDate);
  }, [selectedDate, fetchAvailability]);

  const handleContinue = function() {
    if (!selectedDate || !selectedTime) return;
    const params = new URLSearchParams({
      service: serviceName,
      duration: duration.toString(),
      date: format(selectedDate, "yyyy-MM-dd"),
      time: selectedTime,
    });
    navigate("/prenota/conferma?" + params.toString());
  };

  const allVisibleSlots = [...slotsMattina, ...busySlots.filter(function(s) {
    const { mattina, pomeriggio } = generateSlotsForDay(selectedDate || new Date());
    return [...mattina, ...pomeriggio].includes(s);
  }), ...slotsPomeriggio];

  return (
    <div className="min-h-screen bg-background">
      <BookingHeader
        step={2}
        totalSteps={3}
        title="Data e Orario"
        onBack={function() { navigate("/prenota"); }}
      />
      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">

        <div className="bg-card rounded-2xl border border-border p-4">
          <DatePicker selectedDate={selectedDate} onSelect={setSelectedDate} />
        </div>

        {selectedDate && (
          <div className="bg-card rounded-2xl border border-border p-4 space-y-4">
            <h3 className="font-heading font-semibold text-base">
              Orari Disponibili — {format(selectedDate, "d MMMM", { locale: it })}
            </h3>

            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <span className="text-sm text-muted-foreground">Caricamento...</span>
              </div>
            ) : (
              <>
                {/* Mattina */}
                {slotsMattina.length > 0 || busySlots.some(function(s) {
                  return generateSlotsForDay(selectedDate).mattina.includes(s);
                }) ? (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                      Mattina
                    </p>
                    <TimeSlots
                      slots={slotsMattina}
                      busySlots={busySlots.filter(function(s) {
                        return generateSlotsForDay(selectedDate).mattina.includes(s);
                      })}
                      selectedTime={selectedTime}
                      onSelect={setSelectedTime}
                      isLoading={false}
                    />
                  </div>
                ) : null}

                {/* Pomeriggio */}
                {slotsPomeriggio.length > 0 || busySlots.some(function(s) {
                  return generateSlotsForDay(selectedDate).pomeriggio.includes(s);
                }) ? (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                      Pomeriggio
                    </p>
                    <TimeSlots
                      slots={slotsPomeriggio}
                      busySlots={busySlots.filter(function(s) {
                        return generateSlotsForDay(selectedDate).pomeriggio.includes(s);
                      })}
                      selectedTime={selectedTime}
                      onSelect={setSelectedTime}
                      isLoading={false}
                    />
                  </div>
                ) : null}

                {slotsMattina.length === 0 && slotsPomeriggio.length === 0 && busySlots.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    Nessuno slot disponibile per questa data
                  </p>
                )}
              </>
            )}
          </div>
        )}

        {selectedTime && (
          <div className="sticky bottom-6 z-30">
            <Button
              onClick={handleContinue}
              className="w-full py-6 rounded-xl text-base font-semibold shadow-lg shadow-primary/20"
            >
              Continua — {selectedTime}
            </Button>
          </div>
        )}

      </div>
      <WhatsAppFAB />
    </div>
  );
}
