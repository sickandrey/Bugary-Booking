import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { format, parseISO } from "date-fns";
import { it } from "date-fns/locale";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Scissors, Calendar, Clock, Loader2, CheckCircle2 } from "lucide-react";
import BookingHeader from "../components/booking/BookingHeader";
import WhatsAppFAB from "../components/WhatsAppFAB";
import { motion } from "framer-motion";

const MAKE_PRENOTA_URL = "https://hook.eu1.make.com/b7taltnf4skdy9ludkk691e8qlmjk3oy";

export default function ConfirmBooking() {
  const navigate = useNavigate();
  const urlParams = new URLSearchParams(window.location.search);
  const serviceName = urlParams.get("service") || "";
  const duration = parseInt(urlParams.get("duration") || "30");
  const dateStr = urlParams.get("date") || "";
  const time = urlParams.get("time") || "";

  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      // Costruisce la data ISO completa già pronta per Google Calendar
      // es. "2026-06-15T10:00:00+02:00"
      const [ore, minuti] = time.split(":");
      const dataOraStart = new Date(
        parseInt(dateStr.split("-")[0]),
        parseInt(dateStr.split("-")[1]) - 1,
        parseInt(dateStr.split("-")[2]),
        parseInt(ore),
        parseInt(minuti),
        0
      );
      const dataOraEnd = new Date(dataOraStart.getTime() + duration * 60000);

      // Formatta in ISO locale italiano (senza conversione UTC)
      const pad = (n) => String(n).padStart(2, "0");
      const formatISO = (d) =>
        `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:00+02:00`;

      const startISO = formatISO(dataOraStart);
      const endISO = formatISO(dataOraEnd);

      console.log("📤 Start ISO:", startISO);
      console.log("📤 End ISO:", endISO);

      const qs = new URLSearchParams({
        nome: form.name,
        telefono: form.phone,
        email: form.email || "",
        servizio: serviceName,
        durata_minuti: String(duration),
        data: dateStr,
        ora: time,
        start: startISO,
        end: endISO,
      }).toString();

      const response = await fetch(MAKE_PRENOTA_URL + "?" + qs);

      console.log("📥 Risposta Make:", response.status);

      if (!response.ok) {
        throw new Error("Errore Make: " + response.status);
      }

      setIsConfirmed(true);

    } catch (error) {
      console.error("❌ Errore:", error);
      setSubmitError(
        "Errore durante la prenotazione. Riprova o contattaci su WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isConfirmed) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-sm"
        >
          <div className="w-20 h-20 rounded-full bg-green-100 mx-auto flex items-center justify-center mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="font-heading text-2xl font-bold mb-2">Prenotazione Confermata!</h2>
          <p className="text-muted-foreground text-sm mb-2">
            {serviceName} —{" "}
            {format(parseISO(dateStr), "EEEE d MMMM", { locale: it })} alle {time}
          </p>
          <Button onClick={() => navigate("/")} variant="outline" className="rounded-xl">
            Torna alla Home
          </Button>
        </motion.div>
        <WhatsAppFAB />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <BookingHeader
        step={3}
        totalSteps={3}
        title="Conferma"
        onBack={() => navigate(-1)}
      />

      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">

        <div className="bg-card rounded-2xl border border-border p-5">
          <h3 className="font-heading font-semibold text-base mb-3">Riepilogo</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Scissors className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-sm">{serviceName} ({duration} min)</span>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-sm capitalize">
                {dateStr && format(parseISO(dateStr), "EEEE d MMMM yyyy", { locale: it })}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-sm">{time}</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-card rounded-2xl border border-border p-5 space-y-4">
          <h3 className="font-heading font-semibold text-base mb-1">I tuoi dati</h3>

          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm">Nome e Cognome *</Label>
            <Input
              id="name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Mario Rossi"
              className="rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm">Telefono *</Label>
            <Input
              id="phone"
              required
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+39 333 000 0000"
              className="rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm">Email (facoltativa)</Label>
            <Input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="mario@email.com"
              className="rounded-xl"
            />
          </div>

          {submitError && (
            <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
              {submitError}
            </p>
          )}

          <Button
            type="submit"
            disabled={isSubmitting || !form.name || !form.phone}
            className="w-full py-6 rounded-xl text-base font-semibold mt-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                Prenotazione in corso...
              </>
            ) : (
              "Conferma Prenotazione"
            )}
          </Button>
        </form>

      </div>

      <WhatsAppFAB />
    </div>
  );
}
