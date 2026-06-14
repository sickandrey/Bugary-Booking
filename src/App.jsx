import { Toaster } from "@/components/ui/toaster";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "@/pages/Home";
import SelectService from "@/pages/SelectService";
import SelectDateTime from "@/pages/SelectDateTime";
import ConfirmBooking from "@/pages/ConfirmBooking";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-center px-4">
      <h1 className="text-4xl font-bold mb-2">404</h1>
      <p className="text-muted-foreground mb-6">Pagina non trovata</p>
      <a href="/" className="text-primary underline">Torna alla Home</a>
    </div>
  );
}

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/prenota" element={<SelectService />} />
          <Route path="/prenota/data" element={<SelectDateTime />} />
          <Route path="/prenota/conferma" element={<ConfirmBooking />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
      <Toaster />
    </>
  );
}

export default App;
