import { Clock, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function ServiceCard({ service, onSelect, index }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      onClick={() => onSelect(service)}
      className="w-full text-left group"
    >
      <div className="flex items-center justify-between p-5 rounded-xl border border-border bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300">
        <div className="flex-1 min-w-0">
          <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {service.name}
          </h3>
          {service.description && (
            <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{service.description}</p>
          )}
          <div className="flex items-center gap-3 mt-2">
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              {service.duration_minutes} min
            </span>
            <span className="text-sm font-semibold text-primary">€{service.price?.toFixed(2)}</span>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0 ml-3" />
      </div>
    </motion.button>
  );
}