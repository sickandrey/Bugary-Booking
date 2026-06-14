import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  isToday,
  isBefore,
  startOfDay,
  getDay,
} from "date-fns";
import { it } from "date-fns/locale";
import { motion, AnimatePresence } from "framer-motion";

// ✅ RIMOSSO: const CLOSED_DAYS = [0, 1] — domenica e lunedì ora sono aperti

export default function DatePicker({ selectedDate, onSelect }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const today = startOfDay(new Date());

  const days = useMemo(() => {
    const start = startOfMonth(currentMonth);
    const end = endOfMonth(currentMonth);
    const allDays = eachDayOfInterval({ start, end });
    const startDayOfWeek = (getDay(start) + 6) % 7; // Lunedì = 0
    const padding = Array(startDayOfWeek).fill(null);
    return [...padding, ...allDays];
  }, [currentMonth]);

  const isDisabled = (day) => {
    if (!day) return true;
    // ✅ Unico criterio di disabilitazione: giorni passati
    if (isBefore(day, today)) return true;
    return false;
    // ✅ RIMOSSO: return CLOSED_DAYS.includes(getDay(day))
  };

  const weekDays = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];

  return (
    <div className="w-full">
      {/* Navigazione mese */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
          className="p-2 rounded-lg hover:bg-accent transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h3 className="font-heading font-semibold text-lg capitalize">
          {format(currentMonth, "MMMM yyyy", { locale: it })}
        </h3>
        <button
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          className="p-2 rounded-lg hover:bg-accent transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Intestazioni giorni */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((d) => (
          <div
            key={d}
            className="text-center text-xs font-medium text-muted-foreground py-2"
          >
            {d}
          </div>
        ))}
      </div>

      {/* Griglia giorni con animazione */}
      <AnimatePresence mode="wait">
        <motion.div
          key={format(currentMonth, "yyyy-MM")}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-7 gap-1"
        >
          {days.map((day, i) => {
            const disabled = isDisabled(day);
            const selected = day && selectedDate && isSameDay(day, selectedDate);
            const todayMark = day && isToday(day);

            return (
              <button
                key={i}
                disabled={disabled || !day}
                onClick={() => day && onSelect(day)}
                className={`
                  aspect-square rounded-lg text-sm font-medium transition-all duration-200
                  ${!day ? "invisible" : ""}
                  ${
                    disabled
                      ? "text-muted-foreground/30 cursor-not-allowed"
                      : "hover:bg-primary/10 cursor-pointer"
                  }
                  ${
                    selected
                      ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md"
                      : ""
                  }
                  ${
                    todayMark && !selected
                      ? "ring-1 ring-primary/40 text-primary font-bold"
                      : ""
                  }
                `}
              >
                {day ? format(day, "d") : ""}
              </button>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
