import { useEffect, useState } from "react";
import { INSCRIPCION_VERANO_URL } from "../inscripcion.js";
import "./Hero.css";

const base = import.meta.env.BASE_URL;

const MAIN_PHOTOS = [
  { src: `${base}gallery/tenis-mesa-entrenamiento.jpg`, alt: "Entrenamiento de tenis de mesa MultiDeporte Pro" },
  { src: `${base}gallery/piscina-ucm-ninos.jpg`, alt: "Clase grupal de natación con niños y niñas" },
  { src: `${base}gallery/tenis-mesa-infinity.jpg`, alt: "Tenis de mesa en Infinity Talca" },
];

const ACCENT_PHOTOS = [
  { src: `${base}gallery/paratenismo-mesa.jpg`, alt: "Paratenismo de mesa" },
  { src: `${base}gallery/piscina-ucm-clase.jpg`, alt: "Clase de natación infantil" },
];

function useRotatingIndex(length, intervalMs) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const id = setInterval(() => {
      setIndex((i) => (i + 1) % length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [length, intervalMs]);

  return index;
}

export default function Hero() {
  const mainIndex = useRotatingIndex(MAIN_PHOTOS.length, 4000);
  const accentIndex = useRotatingIndex(ACCENT_PHOTOS.length, 5000);

  return (
    <section id="inicio" className="hero">
      <div className="hero__lanes" aria-hidden="true">
        <span className="lane lane--red" />
        <span className="lane lane--blue" />
        <span className="lane lane--green" />
      </div>

      <div className="container hero__grid">
        <div className="hero__copy">
          <a
            className="hero__aviso"
            href={INSCRIPCION_VERANO_URL}
            target="_blank"
            rel="noreferrer"
          >
            Natación verano 2027: <strong>inscríbete aquí</strong>
          </a>
          <p className="eyebrow hero__eyebrow">Talca · Deporte inclusivo</p>
          <h1 className="hero__title">
            Muévete <span>sin límites</span>
          </h1>
          <p className="hero__lead">
            Natación por hora en la Piscina Atenas de Talca, eventos deportivos con instituciones
            públicas y privadas, asesorías en gestión de proyectos deportivos y convenios con
            empresas. Deporte para todos, con entrenadores que inspiran.
          </p>
          <div className="hero__actions">
            <a className="btn btn-primary" href="#talleres">
              Ver talleres
            </a>
            <a
              className="btn btn-ghost hero__whatsapp"
              href="https://wa.me/56953423772"
              target="_blank"
              rel="noreferrer"
            >
              Escríbenos por WhatsApp
            </a>
          </div>

          <dl className="hero__stats">
            <div>
              <dt>Disciplinas</dt>
              <dd>4+</dd>
            </div>
            <div>
              <dt>Modalidad</dt>
              <dd>A domicilio</dd>
            </div>
            <div>
              <dt>Horarios</dt>
              <dd>Flexibles</dd>
            </div>
          </dl>
        </div>

        <div className="hero__visual">
          <figure className="hero__photo hero__photo--main">
            {MAIN_PHOTOS.map((p, i) => (
              <img
                key={p.src}
                src={p.src}
                alt={p.alt}
                className={i === mainIndex ? "is-active" : ""}
              />
            ))}
          </figure>
          <figure className="hero__photo hero__photo--accent">
            {ACCENT_PHOTOS.map((p, i) => (
              <img
                key={p.src}
                src={p.src}
                alt={p.alt}
                className={i === accentIndex ? "is-active" : ""}
              />
            ))}
          </figure>
          <img className="hero__badge" src={`${base}brand/logo.png`} alt="MultiDeporte Pro" />
        </div>
      </div>
    </section>
  );
}
