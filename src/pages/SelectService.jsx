import { useNavigate } from "react-router-dom";
import BookingHeader from "../components/booking/BookingHeader";
import ServiceCard from "../components/booking/ServiceCard";
import WhatsAppFAB from "../components/WhatsAppFAB";

const SERVIZI = [
  { id: 1, name: "Taglio",             price: 15, duration_minutes: 20, description: "Taglio capelli" },
  { id: 2, name: "Taglio barba",       price: 20, duration_minutes: 20, description: "Rifinitura e modellatura barba" },
  { id: 3, name: "Taglio bambino",     price: 13, duration_minutes: 20, description: "Taglio per i più piccoli" },
  { id: 4, name: "Taglio sopracciglia",price: 17, duration_minutes: 20, description: "Modellatura sopracciglia" },
  { id: 5, name: "Taglio disegni",     price: 18, duration_minutes: 20, description: "Taglio con disegni personalizzati" },
];

export default function SelectService() {
  const navigate = useNavigate();

  const handleSelect = (service) => {
    const params = new URLSearchParams({
      service: service.name,
      duration: service.duration_minutes.toString(),
      price: service.price.toString(),
    });
    navigate("/prenota/data?" + params.toString());
  };

  return (
    <div className="min-h-screen bg-background">
      <BookingHeader step={1} totalSteps={3} title="Scegli il Servizio" onBack={() => navigate("/")} />

      <div className="max-w-lg mx-auto px-4 py-6">
        <div className="space-y-3">
          {SERVIZI.map((s, i) => (
            <ServiceCard key={s.id} service={s} onSelect={handleSelect} index={i} />
          ))}
        </div>
      </div>

      <WhatsAppFAB />
    </div>
  );
}
