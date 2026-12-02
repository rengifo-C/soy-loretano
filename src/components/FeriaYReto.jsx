import React, { useState } from 'react';
import { INICIATIVAS_CULTURALES } from '../data/loretanoData';
import { Mototaxi, Guacamayo } from './AmazonDrawings';

export function FeriaYReto() {
  const [familiasComprometidas, setFamiliasComprometidas] = useState(128);
  const [retoAceptado, setRetoAceptado] = useState(false);
  const [libritosDonados, setLibritosDonados] = useState(240);
  const [libritoApoyado, setLibritoApoyado] = useState(false);
  const [mostrarPreviewLibrito, setMostrarPreviewLibrito] = useState(false);

  const { diaLoretano, domingoSinCelular, libritosPapel } = INICIATIVAS_CULTURALES;

  const aceptarReto = () => {
    if (!retoAceptado) {
      setFamiliasComprometidas(prev => prev + 1);
      setRetoAceptado(true);
      alert("¡Bravo! Tu familia se ha sumado al reto del 'Domingo sin celular'. ¡Este domingo la abuelita tiene la palabra!");
    }
  };

  const apoyarLibrito = () => {
    if (!libritoApoyado) {
      setLibritosDonados(prev => prev + 5);
      setLibritoApoyado(true);
      alert("¡Muchísimas gracias por tu gran corazón loretano! Te has sumado para armar o donar 5 libritos de papel para los niños y abuelitos que no tienen celular. ¡Nadie se queda atrás!");
    }
  };

  return (
    <section id="iniciativas" className="section-container bg-warm-forest">
      <div className="section-header">
        <span className="badge-tag verde">🌿 Compromiso e Inclusión Amazónica</span>
        <h2 className="section-title">Nuestras Propuestas para Iquitos</h2>
        <p className="section-desc">
          Para que ningún joven ni abuelito loretano pierda su cultura, llevamos la tradición al colegio, a la casa y a cada rincón sin internet.
        </p>
      </div>

      <p className="mobile-carousel-hint">👈 Desliza para ver nuestras 3 propuestas 👉</p>

      <div className="iniciativas-grid">
        {/* Tarjeta 1: Feria "Día Loretano" en el Colegio */}
        <article className="iniciativa-card card-colegio">
          <div className="iniciativa-header">
            <span className="iniciativa-badge badge-colegio">🏫 Propuesta 1: En el Colegio</span>
            <h3 className="iniciativa-title">{diaLoretano.titulo}</h3>
            <p className="iniciativa-lema">“{diaLoretano.lema}”</p>
          </div>

          <p className="iniciativa-obj">{diaLoretano.objetivo}</p>

          <div className="actividades-list">
            {diaLoretano.actividades.map((act, idx) => (
              <div key={idx} className="actividad-item">
                {act.icono === '👵' ? (
                  <img
                    src="/assets/cuentos/abuelita-narradora.jpg"
                    alt="Abuelita cuentacuentos"
                    className="act-abuelita-img"
                  />
                ) : (
                  <span className="act-icono">{act.icono}</span>
                )}
                <div className="act-info">
                  <strong>{act.nombre}</strong>
                  <p>{act.descripcion}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="iniciativa-footer">
            <button
              onClick={() => alert("¡Excelente iniciativa! Puedes presentar esta propuesta a los profesores y directores de tu colegio para celebrar el Día Loretano.")}
              className="btn-proponer-colegio"
            >
              📋 ¡Llevar esta propuesta a mi colegio!
            </button>
          </div>
        </article>

        {/* Tarjeta 2: "Domingo sin Celular" en Casa */}
        <article className="iniciativa-card card-familia">
          <div className="iniciativa-header">
            <span className="iniciativa-badge badge-familia">🏡 Propuesta 2: En Casa en Familia</span>
            <h3 className="iniciativa-title">{domingoSinCelular.titulo}</h3>
            <p className="iniciativa-lema">“{domingoSinCelular.lema}”</p>
          </div>

          <p className="iniciativa-obj">{domingoSinCelular.objetivo}</p>

          <div className="pasos-reto-box">
            <h4>¿Cómo cumplir el reto este domingo?</h4>
            <div className="pasos-reto-list">
              {domingoSinCelular.pasosReto.map((p, idx) => (
                <div key={idx} className="paso-reto-row">
                  <span className="num-circulo-reto">{p.paso}</span>
                  <p>{p.texto}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="reto-compromiso-card">
            <p className="compromiso-text">{domingoSinCelular.compromiso}</p>
            <div className="reto-contador-box">
              <span className="num-familias">👨‍👩‍👧‍👦 {familiasComprometidas}</span>
              <span>familias ya aceptaron el reto en Iquitos</span>
            </div>

            <button
              onClick={aceptarReto}
              className={`btn-aceptar-reto ${retoAceptado ? 'aceptado' : ''}`}
            >
              {retoAceptado ? "✓ ¡Reto Aceptado en mi Hogar!" : "🤝 ¡Mi Familia Acepta el Reto!"}
            </button>
          </div>
        </article>

        {/* Tarjeta 3: Libritos de Papel Loretano (Para los que no tienen celular) */}
        <article className="iniciativa-card card-libritos">
          <div className="iniciativa-header">
            <span className="iniciativa-badge badge-libritos">📖 Propuesta 3: Inclusión Cultural</span>
            <h3 className="iniciativa-title">{libritosPapel.titulo}</h3>
            <p className="iniciativa-lema">“{libritosPapel.lema}”</p>
          </div>

          <p className="iniciativa-obj">{libritosPapel.objetivo}</p>

          <div className="actividades-list">
            {libritosPapel.puntosClave.map((punto, idx) => (
              <div key={idx} className="actividad-item item-librito">
                <span className="act-icono">{punto.icono}</span>
                <div className="act-info">
                  <strong>{punto.nombre}</strong>
                  <p>{punto.descripcion}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="reto-compromiso-card compromiso-librito">
            <p className="compromiso-text">{libritosPapel.compromiso}</p>
            <div className="reto-contador-box">
              <span className="num-libritos">📚 {libritosDonados}</span>
              <span>libritos de papel armados y repartidos en Iquitos y riberas</span>
            </div>

            <div className="librito-actions-stack">
              <button
                onClick={apoyarLibrito}
                className={`btn-apoyar-librito ${libritoApoyado ? 'apoyado' : ''}`}
              >
                {libritoApoyado ? "✓ ¡Apoyaste con 5 Libritos de Papel!" : "✍️ ¡Quiero ayudar a hacer libritos de papel!"}
              </button>

              <button
                type="button"
                onClick={() => setMostrarPreviewLibrito(!mostrarPreviewLibrito)}
                className="btn-ver-indice-librito"
              >
                {mostrarPreviewLibrito ? "✕ Ocultar índice del librito" : "🔍 Ver qué contiene el Librito de Papel"}
              </button>
            </div>

            {mostrarPreviewLibrito && (
              <div className="librito-preview-popover">
                <h5>📑 Contenido del Librito de Papel Loretano:</h5>
                <ul>
                  <li>🌿 <strong>Capítulo 1:</strong> Mitos y Cuentos de los Abuelos (Chullachaqui, Yacuruna, Bufeo, Sirena y Tunche para colorear).</li>
                  <li>🍲 <strong>Capítulo 2:</strong> Recetas Sagradas de la Selva (Cómo envolver el Juane en hoja de bijao, hacer tacacho y patarashca).</li>
                  <li>💃 <strong>Capítulo 3:</strong> Danzas Tradicionales (Pasos y compases de La Pandilla, Buri Buriti, Danza Shipiba y Sitaracuy).</li>
                  <li>📍 <strong>Capítulo 4:</strong> Centros Turísticos de Iquitos (El Malecón Tarapacá, Casa de Fierro, Belén y Quistococha).</li>
                </ul>
                <small className="librito-nota-pie">¡Impreso con amor en papel reciclado para que la selva viva en cada hogar!</small>
              </div>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
