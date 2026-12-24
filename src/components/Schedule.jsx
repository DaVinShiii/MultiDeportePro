import { useAutoScroll } from "../hooks/useAutoScroll.js";
import "./Schedule.css";

const ITEMS = [
  { time: "VERANO 2027", title: "Escuela de natación", place: "Inscripciones abiertas" },
  { time: "POR HORA", title: "Natación piscina UCM", place: "Piscina Temperada UCM" },
  { time: "SEGÚN CONVOCATORIA", title: "Eventos con instituciones", place: "Talca y la región" },
  { time: "CONVENIOS ANUALES", title: "Alianzas con empresas", place: "A medida de cada empresa" },
  { time: "A DOMICILIO", title: "Programas personalizados", place: "Talca y alrededores" },
];

function Group({ innerRef, hidden }) {
  return (
    <div className="ticker__group" ref={innerRef} aria-hidden={hidden || undefined}>
      {ITEMS.map((it, i) => (
        <div className="ticker__item" key={i}>
          <span className="ticker__time">{it.time}</span>
          <span className="ticker__title">{it.title}</span>
          <span className="ticker__place">{it.place}</span>
        </div>
      ))}
    </div>
  );
}

export default function Schedule() {
  const { trackRef, groupRef } = useAutoScroll(24);

  return (
    <section className="ticker" aria-label="Próximos talleres">
      <div className="ticker__label">
        <span className="ticker__dot" />
        Próximos talleres
      </div>
      <div className="ticker__track" ref={trackRef}>
        <Group innerRef={groupRef} />
        <Group hidden />
      </div>
    </section>
  );
}
