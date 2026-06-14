import { motion } from "framer-motion";
import { Clock, Loader2 } from "lucide-react";

export default function TimeSlots({ slots, busySlots = [], selectedTime, onSelect, isLoading }) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
        <span className="ml-2 text-sm text-muted-foreground">Caricamento disponibilità...</span>
      </div>
    );
  }

  // Tutti gli slot = liberi + occupati, ordinati
  const allSlots = [...new Set([...slots, ...busySlots])].sort();

  if (!allSlots || allSlots.length === 0) {
    return (
      <div className="text-center py-8">
        <Clock className="w-8 h-8 text-muted-foreground/40 mx-auto mb-2" />
        <p className="text-sm text-muted-foreground">Nessuno slot disponibile per questa data</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
      {allSlots.map((slot, i) => {
        const isBusy = busySlots.includes(slot);
        const isSelected = selectedTime === slot;

        return (
          <motion.button
            key={slot}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.02 }}
            onClick={() => !isBusy && onSelect(slot)}
            disabled={isBusy}
            className={`
              py-2.5 px-3 rounded-lg text-sm font-medium transition-all duration-200 border
              ${isBusy
                ? "border-border/40 bg-muted/30 text-muted-foreground/40 cursor-not-allowed line-through"
                : isSelected
                  ? "bg-primary text-primary-foreground border-primary shadow-md"
                  : "border-border hover:border-primary/40 hover:bg-primary/5 cursor-pointer"
              }
            `}
          >
            {slot}
          </motion.button>
        );
      })}
    </div>
  );
}
