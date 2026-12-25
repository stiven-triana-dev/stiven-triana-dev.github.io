import { Fragment, useEffect, useRef, useState } from 'react'
import { contacto, proyectos, trayectoria, certificaciones, roles, metodo, terminales, pilares, panel, servicios, tecnologias } from './data.js'
import {
  gsap,
  sinMovimiento,
  detenerScroll,
  reanudarScroll,
  useDesplazamientoSuave,
  useAnimacionesDePagina,
  useMagnetismo,
  useBrilloEnTarjetas,
} from './movimiento.js'
import { LogoGrande, LogoMini } from './Logo.jsx'
import { LogoTecnologia, IconoServicio } from './Iconos.jsx'

const base = import.meta.env.BASE_URL

function Titulo({ as = 'h2', texto, className = '', id }) {
  const palabras = texto.split(' ')
  const contenido = palabras.map((p, i) => (
    <Fragment key={i}>
      <span className="palabra" aria-hidden="true">
        <span>{p}</span>
      </span>
      {i < palabras.length - 1 ? ' ' : ''}
    </Fragment>
  ))
  const props = { className: `titulo-animado ${className}`, id, 'aria-label': texto }
  return as === 'h1' ? <h1 {...props}>{contenido}</h1> : <h2 {...props}>{contenido}</h2>
}

function Etiqueta({ children }) {
  return (
    <p className="etiqueta" data-revelar>
      {children}
    </p>
  )
}

function Roles() {
  const [indice, setIndice] = useState(0)
  const [texto, setTexto] = useState(() => (sinMovimiento() ? roles[0] : ''))
  const [borrando, setBorrando] = useState(false)

  useEffect(() => {
    if (sinMovimiento()) return
    const completo = roles[indice]
    let espera = borrando ? 35 : 70
    if (!borrando && texto === completo) espera = 1800
    if (borrando && texto === '') espera = 300
    const t = setTimeout(() => {
      if (!borrando && texto === completo) setBorrando(true)
      else if (borrando && texto === '') {
        setBorrando(false)
        setIndice((i) => (i + 1) % roles.length)
      } else setTexto(borrando ? completo.slice(0, texto.length - 1) : completo.slice(0, texto.length + 1))
    }, espera)
    return () => clearTimeout(t)
  }, [texto, borrando, indice])

  return (
    <p className="roles" data-revelar>
      <span className="sr-only">Perfiles: {roles.join(', ')}.</span>
      <span aria-hidden="true">
        <span className="roles__signo">&gt;</span> {texto}
        <span className="roles__cursor" />
      </span>
    </p>
  )
}

function Terminal() {
  const [activa, setActiva] = useState(0)
  const [hechas, setHechas] = useState(() => (sinMovimiento() ? terminales[0].pruebas.length : 0))
  const [vuelta, setVuelta] = useState(0)
  const t = terminales[activa]
  const total = t.pruebas.length

  useEffect(() => {
    setHechas(sinMovimiento() ? total : 0)
  }, [activa, vuelta, total])

  useEffect(() => {
    if (hechas >= total) return
    const espera = setTimeout(() => setHechas((n) => n + 1), hechas === 0 ? 550 : 95)
    return () => clearTimeout(espera)
  }, [hechas, total])

  const terminado = hechas >= total

  return (
    <figure className="corrida" aria-label={`Pruebas de ${t.nombre}: ${t.resultado.join('. ')}`}>
      <div className="corrida__pestanas" role="tablist" aria-label="Elige un proyecto">
        {terminales.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={i === activa}
            className={i === activa ? 'activa' : ''}
            onClick={() => setActiva(i)}
          >
            {x.nombre}
          </button>
        ))}
      </div>
      <div className="corrida__barra" aria-hidden="true">
        <span className="corrida__puntos">
          <i />
          <i />
          <i />
        </span>
        <span>
          {t.id} — {t.comando}
        </span>
      </div>
      <pre className="corrida__salida" aria-hidden="true">
        <span className="c-cmd">$ {t.comando}</span>
        {'\n'}
        {t.pruebas.slice(0, hechas).map((c) => (
          <span key={c}>
            <span className="c-ok">✓</span> {c}
            {'\n'}
          </span>
        ))}
        {terminado ? (
          <>
            {'\n'}
            <span className="c-res">{t.resultado[0]}</span>
            {'\n'}
            <span className="c-build">{t.resultado[1]}</span>
          </>
        ) : (
          <span className="c-cursor">▍</span>
        )}
      </pre>
      <button type="button" className="corrida__repetir" onClick={() => setVuelta((v) => v + 1)} disabled={!terminado}>
        ↻ Correr de nuevo
      </button>
    </figure>
  )
}

function Tema() {
  const [tema, setTema] = useState(() => {
    try {
      return localStorage.getItem('tema') || 'dark'
    } catch {
      return 'dark'
    }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = tema
    try {
      localStorage.setItem('tema', tema)
    } catch {}
  }, [tema])

  const oscuro = tema === 'dark'

  return (
    <button className="tema" type="button" onClick={() => setTema(oscuro ? 'light' : 'dark')} aria-label={oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}>
      {oscuro ? (
        <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor" /><g stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></g></svg>
      ) : (
        <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="currentColor" /></svg>
      )}
    </button>
  )
}

function Manifiesto() {
  return (
    <section className="manifiesto" aria-labelledby="t-manifiesto">
      <p className="etiqueta">Cómo construyo</p>
      <h2 id="t-manifiesto" className="manifiesto__titulo" aria-label="Del problema al código">
        <span className="manifiesto__izq" aria-hidden="true">
          Problema
        </span>
        <span className="manifiesto__flecha" aria-hidden="true" />
        <span className="manifiesto__der" aria-hidden="true">
          Código
        </span>
      </h2>
      <p className="manifiesto__texto">
        Primero entiendo qué hay que resolver; después lo construyo y lo pruebo. <strong>Cada decisión tiene un porqué.</strong>
      </p>
      <ol className="manifiesto__pasos">
        {['Entender', 'Construir', 'Probar'].map((p, i) => (
          <li key={p} className="manifiesto__paso">
            <span>{String(i + 1).padStart(2, '0')}</span>
            {p}
          </li>
        ))}
      </ol>
    </section>
  )
}

function Pilares() {
  return (
    <section className="pilares" aria-label="En qué trabajo">
      {pilares.map((p) => (
        <article key={p.palabra} className={`pilar${p.terminal ? ' pilar--terminal' : ''}`}>
          <h2 className="pilar__palabra">{p.palabra}</h2>
          <div className="pilar__cuerpo">
            <p className="pilar__texto" data-revelar>
              {p.texto}
            </p>
            {p.terminal && (
              <div data-revelar>
                <Terminal />
              </div>
            )}
          </div>
        </article>
      ))}
    </section>
  )
}

function Panel() {
  const maximo = Math.max(...panel.barras.map((b) => b.valor))
  return (
    <section className="seccion" aria-labelledby="t-panel">
      <div className="panel tarjeta" data-revelar>
        <div className="panel__cabeza">
          <h2 id="t-panel" className="panel__titulo">
            <span>En números</span> · datos reales de mis repositorios
          </h2>
          <span className="panel__estado">
            <i aria-hidden="true" /> En GitHub
          </span>
        </div>
        <div className="panel__cifras">
          {panel.cifras.map((c) => (
            <div key={c.texto} className="panel__cifra">
              <strong data-contar={c.valor}>{c.valor}</strong>
              <span>{c.texto}</span>
            </div>
          ))}
        </div>
        <div className="panel__barras">
          <p className="panel__leyenda">Pruebas automatizadas por proyecto</p>
          {panel.barras.map((b) => (
            <div key={b.nombre} className="barra">
              <span className="barra__nombre">{b.nombre}</span>
              <span className="barra__pista">
                <span className="barra__relleno" style={{ width: `${(b.valor / maximo) * 100}%` }} />
              </span>
              <span className="barra__valor" data-contar={String(b.valor)}>
                {b.valor}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Servicios() {
  return (
    <section className="seccion" id="servicios" aria-labelledby="t-servicios">
      <Etiqueta>Servicios</Etiqueta>
      <Titulo id="t-servicios" texto="Qué puedo hacer" className="seccion__titulo" />
      <div className="servicios">
        {servicios.map((s) => (
          <article key={s.titulo} className="tarjeta servicio" data-revelar>
            <span className="servicio__marco">
              <IconoServicio nombre={s.icono} />
            </span>
            <h3>{s.titulo}</h3>
            <p>{s.texto}</p>
            <span className="servicio__prueba">{s.prueba}</span>
          </article>
        ))}
      </div>
    </section>
  )
}

function Certificaciones() {
  return (
    <section className="seccion" id="certificaciones" aria-labelledby="t-certificaciones">
      <Etiqueta>Certificaciones</Etiqueta>
      <Titulo id="t-certificaciones" texto="Lo que he certificado" className="seccion__titulo" />
      <div className="certificaciones">
        {certificaciones.map((c) => (
          <article key={c.nombre} className="tarjeta certificado" data-revelar>
            <span className="servicio__marco">
              <IconoServicio nombre="escudo" />
            </span>
            <div>
              <p className="certificado__emisor">{c.emisor}</p>
              <h3>{c.nombre}</h3>
              <p className="certificado__texto">{c.texto}</p>
              <ul className="certificado__detalles">
                {c.detalles.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              {c.verificar && (
                <a className="enlace certificado__verificar" href={c.verificar} target="_blank" rel="noopener noreferrer">
                  Verificar en {c.emisor} <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Tecnologias() {
  return (
    <section className="seccion" id="habilidades" aria-labelledby="t-habilidades">
      <Etiqueta>Habilidades</Etiqueta>
      <Titulo id="t-habilidades" texto="Con qué construyo" className="seccion__titulo" />
      <ul className="tecnologias">
        {tecnologias.map((t) => (
          <li key={t} className="tec" data-revelar>
            <LogoTecnologia nombre={t} />
            <span>{t}</span>
          </li>
        ))}
      </ul>
      <div className="idiomas">
        <h3 className="idiomas__titulo" data-revelar>
          Idiomas
        </h3>
        <div className="idiomas__lista">
          <article className="tarjeta idioma" data-revelar>
            <div className="idioma__cabeza">
              <span className="idioma__codigo" aria-hidden="true">
                ES
              </span>
              <div>
                <h4>Español</h4>
                <p>Lengua materna</p>
              </div>
              <span className="idioma__nivel">Nativo</span>
            </div>
            <div className="idioma__escala" aria-hidden="true">
              <span className="idioma__barra idioma__barra--completa" />
            </div>
          </article>
          <article className="tarjeta idioma" data-revelar>
            <div className="idioma__cabeza">
              <span className="idioma__codigo" aria-hidden="true">
                EN
              </span>
              <div>
                <h4>Inglés</h4>
                <p>Leo documentación técnica sin problema</p>
              </div>
              <span className="idioma__nivel idioma__nivel--avance">B1 en formación</span>
            </div>
            <ol className="idioma__marco" aria-label="Marco común europeo: A2 alcanzado, B1 en formación">
              {['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((n) => (
                <li key={n} className={n === 'A1' || n === 'A2' ? 'hecho' : n === 'B1' ? 'actual' : ''}>
                  {n}
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  )
}

function Detalle({ abierto, cerrar }) {
  const dialogo = useRef(null)
  const foto = useRef(null)
  const boton = abierto?.boton

  useEffect(() => {
    const d = dialogo.current
    if (!d) return
    if (abierto && !d.open) {
      d.showModal()
      d.scrollTop = 0
      detenerScroll()
      if (!sinMovimiento()) {
        if (abierto.origen && foto.current) {
          const destino = foto.current.getBoundingClientRect()
          const o = abierto.origen
          gsap.fromTo(
            foto.current,
            {
              x: o.left - destino.left,
              y: o.top - destino.top,
              scaleX: o.width / destino.width,
              scaleY: o.height / destino.height,
              transformOrigin: 'top left',
            },
            { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.65, ease: 'power3.inOut' },
          )
        }
        gsap.fromTo(d.querySelectorAll('.detalle__texto > *'), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.3, stagger: 0.07 })
      }
    }
    if (!abierto && d.open) d.close()
  }, [abierto])

  useEffect(() => {
    const d = dialogo.current
    const alCerrar = () => {
      reanudarScroll()
      cerrar()
      boton?.focus()
    }
    d.addEventListener('close', alCerrar)
    return () => d.removeEventListener('close', alCerrar)
  }, [cerrar, boton])

  const p = abierto?.p
  const imagen = p?.imagenes[0]

  return (
    <dialog
      ref={dialogo}
      className="detalle"
      aria-labelledby="detalle-titulo"
      onClick={(e) => {
        if (e.target === dialogo.current) dialogo.current.close()
      }}
    >
      {p && (
        <div className="detalle__caja" data-lenis-prevent>
          <button type="button" className="detalle__cerrar" onClick={() => dialogo.current.close()} aria-label="Cerrar">
            ✕
          </button>
          {imagen && (
            <img ref={foto} className="detalle__foto" src={base + imagen.src} alt={imagen.alt} width={abierto.ancho} height={abierto.alto} />
          )}
          <div className="detalle__texto">
            <span className="estado">{p.estado}</span>
            <h3 id="detalle-titulo">{p.nombre}</h3>
            <p className="proyecto__tipo">{p.tipo}</p>
            <div className="bloque">
              <h4 className="bloque__titulo">El problema</h4>
              <p className="problema">{p.problema}</p>
            </div>
            <div className="bloque">
              <h4 className="bloque__titulo">Decisiones</h4>
              <ul className="decisiones">
                {p.decisiones.map((d) => (
                  <li key={d.titulo}>
                    <strong>{d.titulo}</strong>, porque {d.porque}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bloque">
              <h4 className="bloque__titulo">Resultado</h4>
              <dl className="resultados">
                {p.resultados.map((r) => (
                  <div key={r.texto} className="resultado">
                    <dt>{r.valor}</dt>
                    <dd>{r.texto}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <ul className="stack" aria-label="Tecnologías">
              {p.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            {p.enlaces.length > 0 && (
              <p className="proyecto__enlaces">
                {p.enlaces.map((e) => (
                  <a key={e.url} href={e.url} target="_blank" rel="noopener noreferrer" title={e.nota}>
                    {e.texto} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </p>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}

function Proyecto({ p, abrir }) {
  const imagen = p.imagenes[0]
  const abrirDetalle = (e) => {
    const tarjeta = e.currentTarget.closest('.proyecto')
    const foto = tarjeta.querySelector('.proyecto__foto')
    abrir({
      p,
      origen: foto ? foto.getBoundingClientRect() : null,
      ancho: foto?.naturalWidth || 1280,
      alto: foto?.naturalHeight || 800,
      boton: e.currentTarget,
    })
  }
  return (
    <article className="tarjeta proyecto" id={p.id} data-revelar>
      <div className="proyecto__marco">
        {imagen ? (
          <img className="proyecto__foto" src={base + imagen.src} alt={imagen.alt} loading="lazy" />
        ) : (
          <div className="proyecto__sin-foto" aria-hidden="true">
            {p.nombre}
          </div>
        )}
      </div>
      <div className="proyecto__texto">
        <div className="proyecto__fila">
          <span className="estado">{p.estado}</span>
          <span className="proyecto__tipo">{p.tipo}</span>
        </div>
        <h3>{p.nombre}</h3>
        <p className="proyecto__problema">{p.problema}</p>
        <ul className="proyecto__cifras">
          {p.resultados.slice(0, 2).map((r) => (
            <li key={r.texto}>
              <strong>{r.valor}</strong> {r.texto}
            </li>
          ))}
        </ul>
        <div className="proyecto__acciones">
          <button type="button" className="boton boton--acento proyecto__ver" onClick={abrirDetalle}>
            Ver más <span aria-hidden="true">→</span>
          </button>
          {p.enlaces.slice(0, 1).map((e) => (
            <a key={e.url} className="enlace" href={e.url} target="_blank" rel="noopener noreferrer" title={e.nota}>
              {e.texto} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}

function Metodo() {
  const [actual, setActual] = useState(0)
  const total = metodo.length
  const paso = metodo[actual]
  const ir = (i) => setActual(Math.max(0, Math.min(total - 1, i)))
  const numero = (i) => String(i + 1).padStart(2, '0')

  return (
    <section className="metodo" aria-labelledby="t-metodo">
      <div className="metodo__dentro">
        <div className="metodo__lado">
          <p className="etiqueta">Antes del código</p>
          <Titulo id="t-metodo" texto="Así pienso cada proyecto." className="seccion__titulo" />
          <ol className="metodo__puntos">
            {metodo.map((m, i) => (
              <li key={m.titulo}>
                <button
                  type="button"
                  className={`metodo__punto${i <= actual ? ' activo' : ''}`}
                  aria-current={i === actual ? 'step' : undefined}
                  onClick={() => ir(i)}
                >
                  <span>{numero(i)}</span> {m.titulo}
                </button>
              </li>
            ))}
          </ol>
          <div className="metodo__barra" aria-hidden="true">
            <span style={{ transform: `scaleY(${(actual + 1) / total})` }} />
          </div>
        </div>
        <div className="metodo__visor">
          <article key={paso.titulo} className="metodo__paso tarjeta" aria-live="polite">
            <span className="metodo__numero">{numero(actual)}</span>
            <h3>{paso.titulo}</h3>
            <p>{paso.texto}</p>
            <p className="metodo__ejemplo">
              <strong>Ejemplo real:</strong> {paso.ejemplo}
            </p>
          </article>
          <div className="metodo__control">
            <button type="button" className="metodo__flecha" onClick={() => ir(actual - 1)} disabled={actual === 0} aria-label="Paso anterior">
              ←
            </button>
            <span className="metodo__cuenta">
              {numero(actual)} / {numero(total - 1)}
            </span>
            <button type="button" className="metodo__flecha" onClick={() => ir(actual + 1)} disabled={actual === total - 1} aria-label="Paso siguiente">
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const raiz = useRef(null)
  const [detalle, setDetalle] = useState(null)
  useDesplazamientoSuave()
  useAnimacionesDePagina(raiz)
  useMagnetismo('.boton--acento, .nav__cta')
  useBrilloEnTarjetas()

  const cierre = 'Construyamos algo que funcione desde el primer día.'

  return (
    <div ref={raiz}>
      <div className="fondo" aria-hidden="true" />
      <div className="progreso" aria-hidden="true" />
      <a className="saltar" href="#contenido">
        Saltar al contenido
      </a>

      <header className="nav">
        <a className="marca" href="#inicio" aria-label="Inicio">
          <LogoMini />
          <span>Stiven Triana</span>
        </a>
        <nav aria-label="Secciones">
          <a href="#servicios">Servicios</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#habilidades">Habilidades</a>
          <a href="#trayectoria">Trayectoria</a>
        </nav>
        <Tema />
        <a className="boton boton--acento nav__cta" href={contacto.whatsapp} target="_blank" rel="noopener noreferrer">
          Escríbeme
        </a>
      </header>

      <main id="contenido">
        <section className="hero" id="inicio">
          <div className="hero__texto">
            <p className="disponible" data-revelar>
              <span className="disponible__punto" aria-hidden="true" />
              Disponible para empleo o prácticas · remoto o híbrido
            </p>
            <p className="hero__nombre" data-revelar>
              Hola, soy <strong>Neider Stiven Triana Neira</strong>
            </p>
            <Titulo as="h1" texto="Backend que se prueba antes de llegar a producción." />
            <Roles />
            <p className="hero__intro" data-revelar>
              Estudiante de séptimo semestre de Ingeniería de Sistemas en San Gil, Santander. Construyo con Java, Spring Boot y
              PostgreSQL, y no doy nada por terminado sin pruebas automatizadas.
            </p>
            <div className="hero__acciones" data-revelar>
              <a className="boton boton--acento" href={contacto.whatsapp} target="_blank" rel="noopener noreferrer">
                Escríbeme por WhatsApp
              </a>
              <a className="boton" href={base + contacto.cv} download>
                Descargar hoja de vida
              </a>
              <a className="enlace" href="#proyectos">
                Ver proyectos ↓
              </a>
            </div>
          </div>
          <LogoGrande />
        </section>

        <Manifiesto />
        <Pilares />
        <Panel />
        <Servicios />

        <section className="seccion" id="proyectos" aria-labelledby="t-proyectos">
          <Etiqueta>Proyectos</Etiqueta>
          <Titulo id="t-proyectos" texto="Qué he construido" className="seccion__titulo" />
          <p className="seccion__intro" data-revelar>
            Toca «Ver más» para el problema, las decisiones que tomé y por qué, y lo que se logró.
          </p>
          <div className="proyectos">
            {proyectos.map((p) => (
              <Proyecto key={p.id} p={p} abrir={setDetalle} />
            ))}
          </div>
          <p className="seccion__nota" data-revelar>
            El resto de mi código está en{' '}
            <a href={contacto.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            .
          </p>
        </section>

        <Tecnologias />
        <Metodo />
        <Certificaciones />

        <section className="seccion" id="trayectoria" aria-labelledby="t-trayectoria">
          <Etiqueta>Trayectoria</Etiqueta>
          <Titulo id="t-trayectoria" texto="De dónde vengo" className="seccion__titulo" />
          <ol className="linea">
            {trayectoria.map((t) => (
              <li key={t.titulo} data-revelar>
                <span className="linea__fecha">{t.fecha}</span>
                <div>
                  <h3>{t.titulo}</h3>
                  <p>{t.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="contacto" id="contacto" aria-labelledby="t-contacto">
          <p className="etiqueta">Contacto</p>
          <h2 id="t-contacto" className="final-animado" aria-label={cierre}>
            {cierre.split(' ').map((p, i) => (
              <span key={i} className="palabra-final" aria-hidden="true">
                {p}{' '}
              </span>
            ))}
          </h2>
          <p data-revelar>Escríbeme para una vacante, una práctica o un proyecto.</p>
          <div className="contacto__acciones" data-revelar>
            <a className="boton boton--acento" href={contacto.whatsapp} target="_blank" rel="noopener noreferrer">
              Escríbeme por WhatsApp
            </a>
            <a className="boton" href={`mailto:${contacto.correo}`}>
              {contacto.correo}
            </a>
          </div>
          <p className="contacto__redes" data-revelar>
            <a href={contacto.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={contacto.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={base + contacto.cv} download>Hoja de vida</a>
          </p>
        </section>
      </main>

      <footer className="pie">
        <p>Neider Stiven Triana Neira · San Gil, Colombia</p>
      </footer>

      <Detalle abierto={detalle} cerrar={() => setDetalle(null)} />
    </div>
  )
}
