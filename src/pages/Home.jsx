import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, ChevronRight, Star } from "lucide-react";
import { motion } from "framer-motion";
import WhatsAppFAB from "../components/WhatsAppFAB";

const HOURS = [
  { day: "Lunedì", hours: "09:00–13:00 / 14:20–19:30" },
  { day: "Martedì", hours: "09:00–13:00 / 14:20–19:30" },
  { day: "Mercoledì", hours: "09:00–13:00 / 14:20–19:30" },
  { day: "Giovedì", hours: "09:00–13:00 / 14:20–19:30" },
  { day: "Venerdì", hours: "09:00–13:00 / 14:20–19:30" },
  { day: "Sabato", hours: "09:00–13:00 / 14:30–19:30" },
  { day: "Domenica", hours: "14:30–18:00" },
];

export default function Home() {
  const todayIdx = new Date().getDay();
  const mappedIdx = todayIdx === 0 ? 6 : todayIdx - 1;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ minHeight: "88vh" }}>
        <img
          src="https://media.base44.com/images/public/6a26f2a1ecae0d27b1fb707f/a43150eb8_IMG_1385.jpg"
          alt="Bougary Barber Shop"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* gradient: dark at top and bottom, lighter in the middle to see the shop */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/50" />

        <div className="relative flex flex-col items-center justify-between h-full min-h-[88vh] px-6 py-10 text-center">
          {/* Logo at top */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center"
          >
            <div className="w-44 h-44 rounded-full overflow-hidden shadow-2xl border-2 border-primary/40">
              <img
                src="/logo.png"
                alt="Bougary Barber Shop Logo"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* CTA at bottom */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col items-center gap-3 w-full max-w-sm"
          >
            <p className="text-white/70 text-sm leading-relaxed">
              Stile, precisione e cura del dettaglio.
            </p>
            <Link
              to="/prenota"
              className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-base shadow-lg shadow-primary/30 hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
            >
              Prenota Appuntamento
              <ChevronRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="max-w-lg mx-auto px-4 -mt-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-card rounded-2xl shadow-lg border border-border p-5 space-y-4"
        >
          <a
            href="https://maps.google.com/?q=Via+Fortunato+Venanzio+6+31100+Treviso+TV"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 group"
          >
            <div className="p-2.5 rounded-xl bg-primary/10 flex-shrink-0">
              <MapPin className="w-4.5 h-4.5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Indirizzo</p>
              <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                Via Fortunato Venanzio, 6, 31100 Treviso TV
              </p>
            </div>
          </a>

          <div className="h-px bg-border" />

          <a href="tel:+393520606062" className="flex items-start gap-3 group">
            <div className="p-2.5 rounded-xl bg-primary/10 flex-shrink-0">
              <Phone className="w-4.5 h-4.5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Telefono</p>
              <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                352 060 6062
              </p>
            </div>
          </a>
        </motion.div>
      </section>

      {/* Opening Hours */}
      <section className="max-w-lg mx-auto px-4 mt-6 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-card rounded-2xl shadow-lg border border-border p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4.5 h-4.5 text-primary" />
            <h3 className="font-heading font-semibold text-base">Orari di Apertura</h3>
          </div>
          <div className="space-y-2">
            {HOURS.map((h, i) => (
              <div
                key={h.day}
                className={`flex items-center justify-between py-2 px-3 rounded-lg text-sm ${
                  i === mappedIdx ? "bg-primary/8 border border-primary/15" : ""
                }`}
              >
                <span className={`font-medium ${i === mappedIdx ? "text-primary" : "text-foreground"}`}>
                  {h.day}
                </span>
                <span className={h.hours === "Chiuso" ? "text-muted-foreground" : "text-foreground font-medium"}>
                  {h.hours}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Reviews from Google */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-6 bg-card rounded-2xl shadow-lg border border-border p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              <span className="text-sm font-semibold">Recensioni Google</span>
            </div>
            <a
              href="https://www.google.com/search?q=Bougary+Barber+Shop+Treviso"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-primary underline"
            >
              Vedi tutte
            </a>
          </div>
          <div className="space-y-4">
            {[
              { name: "Marco R.", stars: 5, text: "Il miglior barber shop di Treviso. Professionalità, attenzione al dettaglio e ambiente fantastico!" },
              { name: "Luca B.", stars: 5, text: "Ottimo servizio, personale gentile e risultato impeccabile. Tornerò sicuramente!" },
              { name: "Ahmed K.", stars: 5, text: "Bravi, veloci e precisi. Il taglio è sempre perfetto. Lo consiglio a tutti." },
            ].map((r) => (
              <div key={r.name} className="pb-4 border-b border-border last:border-0 last:pb-0">
                <div className="flex items-center gap-1.5 mb-1">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} className="w-3.5 h-3.5 fill-primary text-primary" />
                  ))}
                  <span className="text-xs font-semibold ml-1 text-muted-foreground">{r.name}</span>
                </div>
                <p className="text-sm text-muted-foreground italic leading-relaxed">"{r.text}"</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <WhatsAppFAB />
    </div>
  );
}