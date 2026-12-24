import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Schedule from "./components/Schedule.jsx";
import EscuelaVerano from "./components/EscuelaVerano.jsx";
import Talleres from "./components/Talleres.jsx";
import Nosotros from "./components/Nosotros.jsx";
import Video from "./components/Video.jsx";
import EventoGaleria from "./components/EventoGaleria.jsx";
import Galeria from "./components/Galeria.jsx";
import Contacto from "./components/Contacto.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppFlotante from "./components/WhatsAppFlotante.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Schedule />
        <EscuelaVerano />
        <Talleres />
        <Nosotros />
        <Video />
        <EventoGaleria />
        <Galeria />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppFlotante />
    </>
  );
}
