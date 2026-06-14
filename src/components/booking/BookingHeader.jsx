import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function BookingHeader({ step, totalSteps, title, onBack }) {
  const navigate = useNavigate();

  return (
    <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-lg mx-auto px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack || (() => navigate(-1))}
            className="p-2 -ml-2 rounded-lg hover:bg-accent transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground font-medium">
              Passo {step} di {totalSteps}
            </p>
            <h2 className="font-heading font-semibold text-lg truncate">{title}</h2>
          </div>
        </div>
        <div className="flex gap-1 mt-3">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <motion.div
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors duration-500 ${
                i < step ? "bg-primary" : "bg-border"
              }`}
              initial={i === step - 1 ? { scaleX: 0 } : {}}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.4 }}
              style={{ transformOrigin: "left" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}