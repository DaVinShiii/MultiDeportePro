import { INSCRIPCION_VERANO_URL } from "../inscripcion.js";
import "./EscuelaVerano.css";

export default function EscuelaVerano() {
  return (
    <section id="verano-2027" className="verano" aria-labelledby="verano-titulo">
      <div className="container verano__row">
        <div className="verano__copy">
          <p className="eyebrow">Inscripciones abiertas</p>
          <h2 id="verano-titulo">Escuela de natación verano 2027</h2>
          <p className="verano__lead">
            Un programa dinámico, seguro e inclusivo para aprender a nadar en vacaciones.
          </p>
        </div>

        <div className="verano__side">
          <dl className="verano__datos">
            <div>
              <dt>Horario</dt>
              <dd>Lunes, martes y miércoles, 11:00 a 12:00</dd>
            </div>
            <div>
              <dt>Lugar</dt>
              <dd>Piscina Atenas, Talca</dd>
            </div>
            <div>
              <dt>Valores</dt>
              <dd className="verano__pagos">
                <span>
                  <strong>Inscripción</strong>
                  <small>Se paga al inscribirte</small>
                </span>
                <strong>$28.500</strong>
              </dd>
              <dd className="verano__pagos">
                <span>
                  <strong>Mensualidad de enero</strong>
                  <small>Se paga al empezar el taller</small>
                </span>
                <strong>$28.500</strong>
              </dd>
              <dd className="verano__pagos verano__pagos--total">
                <strong>Total</strong>
                <strong>$57.000</strong>
              </dd>
            </div>
          </dl>
          <a
            className="btn verano__cta"
            href={INSCRIPCION_VERANO_URL}
            target="_blank"
            rel="noreferrer"
          >
            Inscribirme al verano 2027
          </a>
        </div>
      </div>
    </section>
  );
}
