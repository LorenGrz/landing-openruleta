import Logo from '../components/Logo';
import { EMAIL, PORTFOLIO, README_SETUP, REPO, asset } from './base';

/*
  type: software (site-kind software): a self-hostable raffle toolkit, a developer tool.
  deal: hero centred, nav nav-centre, close close-type, footer footer-dark, rhythm space, buttons solid,
        mark: the client's own logo (the die glyph) in place of the dealt "initial".
        palette: OpenRuleta's own colours through `start.mjs brand` (bg #f6f8fc, ink #0b1220, accent #2563eb).
        type: instrument (Instrument Sans + DM Mono). radius soft. lit ground sand.
        effect: painterly-landscape in the hero window. card ground: gradient-mesh (one card group).
        CSS grounds: bg-band on #como-funciona, bg-dusk on #preguntas.
  moments: liquid-type on the statement (#evento); marquee-row as the last row of #instalar
           (iris-opens was dealt first and dealt again: rhythm "space" has no new ground to open).
  Screens at 1440x900: hero 1, #rueda 1, #evento 1, #como-funciona 2, #instalar 1, #deploy 1,
  #preguntas 1, footer.closing 1.
*/

const ARROW = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

const CHEV = (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TICK = (
  <svg className="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true">
    <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
  </svg>
);

const CHECK_BOX = (
  <span className="ui-check__box">
    <svg viewBox="0 0 16 16">
      <path d="m4.5 8.2 2.3 2.3 4.7-5" />
    </svg>
  </span>
);

// a light palette of its own for every card panel that holds UI (cards.md, Grounds: sky)
const SKY = '{"bg":"#c6d3df","surface":"#d6e0e9","ink":"#25303a","accent":"#3f6a92"}';
const STILL = '{"drift":0,"speed":0}';
const PAINTING = '{"bg":"#a3b0b6","accent":"#c49a6c"}';
const PAINTING_PARAMS = '{"blur":1,"brush":0.35,"slope":0,"hillY":0.3,"horizon":0.62}';

const MAIN_ACTION = 'Ver el repo en GitHub';

const TABLE_DIAGRAM = {
  layout: 'hub',
  motion: { pulse: 'none' },
  alt: 'La tabla participants de Supabase en el centro: el formulario inserta, la rueda marca ganadores, el reinicio los limpia y el CSV los exporta.',
  center: { label: 'participants', icon: 'supabase' },
  spokes: [
    { label: 'apps/form', sub: 'INSERT', icon: 'vercel' },
    { label: 'apps/ruleta', sub: 'won_at, prize', icon: 'ui:ferris-wheel' },
    { label: 'Reiniciar sorteo', icon: 'ui:rotate-ccw' },
    { label: 'Exportar CSV', icon: 'ui:file-spreadsheet' },
  ],
};

const DEPLOY_STEPS = [
  { title: 'Importá el repo de GitHub en Vercel', body: 'Root Directory: apps/form. Vercel detecta Next.js solo.' },
  { title: 'Cargá las variables de Supabase', body: 'NEXT_PUBLIC_SUPABASE_URL y SUPABASE_ANON_KEY, segura en público.' },
  { title: 'Dejá el cron que mantiene activo Supabase', body: 'apps/form/vercel.json pega a /api/ping una vez por día, y el proyecto gratuito no se pausa.' },
  { title: 'Compartí el QR en el evento', body: 'Un QR a la URL del deploy, en una slide del evento.' },
];

const DEPLOY_APPS = [
  { icon: 'github.svg', name: 'GitHub', sub: 'LorenGrz/OpenRuleta importado', target: false },
  { icon: 'vercel.svg', name: 'Vercel', sub: 'Root Directory: apps/form', target: false },
  { icon: 'supabase.svg', name: 'Supabase', sub: 'URL y anon key en variables', target: false },
  { icon: 'ui-clock.svg', name: 'Cron diario', sub: '/api/ping una vez por día', target: true },
];

const STACK = [
  'Next.js 16',
  'React 19',
  'TypeScript',
  'Tailwind CSS v4',
  'pnpm workspaces',
  'Supabase',
  '@supabase/supabase-js',
  'canvas-confetti',
];

const FAQ = [
  {
    q: '¿Necesito un servidor para el sorteo?',
    a: 'No. Supabase hace de backend: el formulario se deploya en Vercel y la rueda corre en tu máquina.',
  },
  {
    q: '¿Cuánto cuesta un sorteo?',
    a: 'Nada extra: todo entra en el plan gratuito de Supabase, con un solo proyecto.',
  },
  {
    q: '¿Qué datos pide el formulario del evento?',
    a: 'Nombre, email y los últimos 3 dígitos del documento, completados desde el celular.',
  },
  {
    q: '¿Qué pasa con una inscripción repetida?',
    a: 'Un índice único por email la rechaza con un 409, y un honeypot frena a los bots.',
  },
  {
    q: '¿Puedo poner la rueda del sorteo en internet?',
    a: 'Sí, detrás de HTTP Basic Auth con una variable de entorno, porque su service_role key lee, actualiza y borra.',
  },
];

export default function Home() {
  return (
    <>
      <header className="nav nav--centre">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Saltar al contenido
          </a>
          <a className="nav__logo" href="#top">
            <Logo />
            OpenRuleta
          </a>
          <nav className="nav__links" aria-label="Principal">
            <div className="nav__item">
              <a className="nav__link" href="#rueda">
                Rueda
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#evento">
                Inscripciones
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#como-funciona">
                Apps
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#instalar">
                Instalación {CHEV}
              </a>
              <div className="nav__menu">
                <div className="wrap grid">
                  <div className="menu-col span-3">
                    <p className="t-label">Instalación</p>
                    <a href="#instalar">
                      Correlo local<span>Node 20+, pnpm y Supabase</span>
                    </a>
                    <a href="#deploy">
                      Deploy del formulario<span>Vercel en 4 pasos</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#preguntas">
                Preguntas
              </a>
            </div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href={REPO}>
              {MAIN_ACTION}
            </a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menú">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero hero--centred" data-enter="" aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text">
              <div className="hero__c">
                <a className="pill" href="#evento">
                  <span>Usado en Data Saturday LATAM Argentina 2026</span>
                </a>
                <h1 id="hero-h">Sorteo open source para eventos</h1>
                <p className="hero__lead">
                  Inscripción por QR desde el celular y una rueda de ganadores, sobre un solo proyecto de Supabase.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={REPO}>
                    {MAIN_ACTION}
                    {ARROW}
                  </a>
                  <a className="btn btn--secondary" href="#instalar">
                    Ver cómo se instala
                  </a>
                </div>
              </div>
              <div
                className="hero__window"
                data-fx="painterly-landscape"
                data-fx-seed="7"
                data-fx-palette={PAINTING}
                data-fx-params={PAINTING_PARAMS}
                role="img"
                aria-label="El formulario público de OpenRuleta: nombre completo, email y los últimos 3 dígitos del documento"
              >
                <div className="ly-piece shot-win" aria-hidden="true">
                  <div className="shot-win__bar">
                    <span className="shot-win__dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span>apps/form</span>
                  </div>
                  <img src={asset('form.png')} alt="" width={1078} height={824} fetchPriority="high" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="rueda" aria-labelledby="rueda-h">
          <div className="wrap">
            <div className="grid">
              <h2 className="span-5" id="rueda-h">
                La rueda que se proyecta en el evento
              </h2>
              <p className="span-6 start-7 rueda__lead">
                Un segmento por participante y la lista en vivo al costado. Gira, marca al ganador y lo saca del bombo
                para las próximas vueltas.
              </p>
            </div>
            <div
              className="app-shot fill"
              role="img"
              aria-label="La rueda de OpenRuleta con doce participantes, el botón Spin y la lista en vivo a la derecha"
            >
              <img src={asset('wheel.png')} alt="" width={1204} height={983} loading="lazy" />
            </div>
          </div>
        </section>

        <section className="section statement" id="evento" data-moment="liquid-type" aria-labelledby="evento-h">
          <div className="wrap">
            <h2 className="mo-lt__type" id="evento-h">
              1000 inscripciones en simultáneo
            </h2>
            <p className="t-lead measure evento__line">
              Es lo que aguantó en las pruebas de carga, sin degradarse. En vivo, en Data Saturday LATAM Argentina 2026,
              unas 300 personas se anotaron a la vez escaneando un QR mientras la rueda sorteaba en el escenario.
            </p>
            <p className="evento__facts">
              Un solo proyecto de Supabase, del plan gratuito. Ningún servicio extra que mantener.
            </p>
          </div>
        </section>

        <section className="section g2 bg-band" id="como-funciona" aria-labelledby="como-h">
          <div className="wrap">
            <div className="group">
              <div className="section-head">
                <h2 id="como-h">
                  OpenRuleta en dos apps y una tabla. <span className="muted">Sin backend propio.</span>
                </h2>
              </div>
              <div className="grid">
                <article className="card card--row card--open span-6 m-nolift">
                  <h3>Recibe inscripciones con la anon key</h3>
                  <p>apps/form es Next.js estático en Vercel. Por RLS, esa clave solo puede hacer INSERT en la tabla.</p>
                  <div
                    className="panel"
                    data-fx="gradient-mesh"
                    data-fx-seed="21"
                    data-fx-params={STILL}
                    data-fx-palette={SKY}
                  >
                    <div className="stage stage--fade-b">
                      <div className="at-right to-edge" style={{ '--ax': '32px', '--ay': '56px' }}>
                        <div className="ui ui-panel ui-toggles" data-ui="toggles">
                          <div className="ui-head">
                            <svg className="ui-icon ui-toggles__ico" viewBox="0 0 16 16" aria-hidden="true">
                              <path d="M8 1.8 13 4v3.6c0 3-2.1 5.4-5 6.6-2.9-1.2-5-3.6-5-6.6V4z" />
                              <path d="m5.8 8 1.6 1.6 3-3.2" />
                            </svg>
                            <div className="ui-title">Permisos de la anon key</div>
                            <span className="ui-spacer" />
                            <div className="ui-meta" data-tg-count="">
                              1 de 3 activos
                            </div>
                          </div>
                          <ul className="ui-toggles__list">
                            {[
                              ['INSERT en participants', 'Lo que hace el formulario', true],
                              ['SELECT', 'Leer la lista', false],
                              ['UPDATE y DELETE', 'Marcar o borrar inscripciones', false],
                            ].map(([label, sub, on]) => (
                              <li className="ui-tg" key={String(label)}>
                                <span className="ui-tg__text">
                                  <span className="ui-tg__label">{label}</span>
                                  <span className="ui-tg__sub">{sub}</span>
                                </span>
                                <button
                                  className={on ? 'ui-switch is-on' : 'ui-switch'}
                                  type="button"
                                  role="switch"
                                  aria-checked={on ? 'true' : 'false'}
                                  aria-label={String(label)}
                                >
                                  <i />
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="card card--row card--open span-6 m-nolift">
                  <h3>Exporta los ganadores de cada sorteo</h3>
                  <p>Al ganar, el premio ya viene con el título del sorteo. Confirmás y exportás el CSV.</p>
                  <div className="panel">
                    <img
                      className="frame__img"
                      src={asset('winner.png')}
                      alt="La ventana de ganador de OpenRuleta con el premio ya cargado y el botón para confirmarlo"
                      width={1078}
                      height={824}
                      loading="lazy"
                      data-source="client"
                      data-subject="captura de la rueda de OpenRuleta"
                    />
                  </div>
                </article>
              </div>
            </div>
            <div className="grid">
              <article className="card card--row card--open span-6 m-nolift">
                <h3>Guarda cada inscripción en participants</h3>
                <p>El form inserta y la rueda marca won_at y prize. Reiniciar sorteo limpia a los ganadores.</p>
                <div className="panel">
                  <div className="dg" data-diagram={JSON.stringify(TABLE_DIAGRAM)} data-dg-still="" />
                </div>
              </article>
              <article className="card card--row card--open span-6 m-nolift">
                <h3>Configura el sorteo en un archivo</h3>
                <p>packages/config/src/index.ts guarda nombre, textos, sponsors, tiempos de la rueda y confeti.</p>
                <div
                  className="panel"
                  data-fx="gradient-mesh"
                  data-fx-seed="34"
                  data-fx-params={STILL}
                  data-fx-palette={SKY}
                >
                  <div className="stage stage--fade-b">
                    <div
                      className="at-rise fit"
                      style={{ '--fit-max': '340px', '--ax': 'max(24px, 50% - 170px)', '--ay': '40px', '--ay-sm': '24px' }}
                      data-ui-loop=""
                    >
                      <div className="ui ui-panel ui-checks" data-ui="checklist">
                        <div className="ui-checks__head">
                          <div className="ui-title">packages/config</div>
                          <span className="ui-spacer" />
                          <div className="ui-meta" data-checks-count="">
                            3 de 6
                          </div>
                        </div>
                        <div className="ui-checks__bar">
                          <i data-checks-bar="" style={{ '--k': '0.5' }} />
                        </div>
                        <ul className="ui-checks__list">
                          {[
                            ['Nombre del evento', true],
                            ['Textos de la app', true],
                            ['Campo de documento', true],
                            ['Sponsors y colaboradores', false],
                            ['Tiempos de la rueda', false],
                            ['Columnas del CSV', false],
                          ].map(([label, done]) => (
                            <li className={done ? 'ui-check is-done' : 'ui-check'} key={String(label)}>
                              {CHECK_BOX}
                              <span className="ui-check__label">{label}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="instalar" aria-labelledby="instalar-h">
          <div className="wrap">
            <div className="grid">
              <div className="span-5 split-col">
                <h2 id="instalar-h">Instalación local con Supabase</h2>
                <p className="t-lead">
                  Cloná el repo, corré supabase/schema.sql en el SQL Editor de Supabase y cada app lee su propio
                  .env.local.
                </p>
                <p>Necesitás Node 20+, pnpm y un proyecto de Supabase.</p>
                <p>El formulario queda en el puerto 3000 y la rueda en el 3100.</p>
                <a className="link" href={README_SETUP}>
                  Leer el README
                </a>
              </div>
              <div
                className="frame frame--split frame--lit span-6 start-7"
                role="img"
                aria-label="Una terminal en el repo OpenRuleta: pnpm install, el schema de Supabase, los dos .env.local y las dos apps en los puertos 3000 y 3100"
              >
                <div className="stage">
                  <div className="at-rise fit" style={{ '--fit-max': '560px', '--ay': '40px' }}>
                    <div className="ui ui-panel ui-term" data-ui="terminal-run">
                      <div className="ui-term__head">
                        <span className="ui-dots" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </span>
                        <span className="ui-term__title">LorenGrz/OpenRuleta</span>
                        <span className="ui-meta">bash</span>
                        <span className="ui-spacer" />
                      </div>
                      <div className="ui-term__screen" data-term-screen="">
                        <div className="ui-term__track" data-term-track="">
                          <div className="ui-term__ln ui-term__cmd">
                            <span className="ui-term__cwd">~/OpenRuleta</span>
                            <span className="ui-term__sig">$</span>
                            <span className="ui-term__typed" data-term-cmd="">
                              pnpm install
                            </span>
                          </div>
                          <div className="ui-term__ln ui-term__meter" data-term-out="" data-term-meter="">
                            <span className="ui-term__bar" style={{ '--p': 1 }}>
                              <i />
                            </span>
                            <span className="ui-term__count" data-term-count="">
                              3 de 3 pasos
                            </span>
                          </div>
                          {[
                            ['supabase/schema.sql', 'SQL Editor'],
                            ['apps/form/.env.local', 'URL + anon key'],
                            ['apps/ruleta/.env.local', 'URL + service_role'],
                          ].map(([path, note]) => (
                            <div className="ui-term__ln ui-term__log" data-term-out="" data-term-step="" key={path}>
                              {TICK}
                              <span className="ui-term__path">{path}</span>
                              <span className="ui-term__n">{note}</span>
                            </div>
                          ))}
                          <div className="ui-term__ln ui-term__gap" data-term-out="" aria-hidden="true" />
                          <div className="ui-term__ln ui-term__sum" data-term-out="">
                            <span className="ui-term__key">pnpm dev:form</span>
                            <span className="ui-term__val">localhost:3000</span>
                          </div>
                          <div className="ui-term__ln ui-term__sum" data-term-out="">
                            <span className="ui-term__key">pnpm dev:ruleta</span>
                            <span className="ui-term__val">localhost:3100</span>
                          </div>
                          <div className="ui-term__ln ui-term__done" data-term-out="" data-term-done="">
                            <span className="ui-term__ok">
                              <svg viewBox="0 0 16 16" aria-hidden="true">
                                <path d="m4.5 8.3 2.4 2.4 4.6-5" />
                              </svg>
                            </span>
                            <b>Listo</b>
                            <span className="ui-term__dim">dos apps, una base</span>
                          </div>
                          <div className="ui-term__ln ui-term__cmd" data-term-next="">
                            <span className="ui-term__cwd">~/OpenRuleta</span>
                            <span className="ui-term__sig">$</span>
                            <span className="ui-term__typed" />
                            <i className="ui-term__caret" aria-hidden="true" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="stack-row" data-moment="marquee-row" data-moment-opts='{"speed": 36}'>
              <ul className="mo-mq__track">
                {STACK.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="deploy" aria-labelledby="deploy-h">
          <div className="wrap">
            <div className="grid">
              <h2 className="span-5" id="deploy-h">
                Deploy del formulario en 4 pasos
              </h2>
              <p className="span-6 start-7 deploy__lead">
                La parte pública se sube a Vercel. La rueda sigue local contra la misma base y toma las inscripciones
                nuevas cada pocos segundos.
              </p>
            </div>
            <div className="grid deploy__body">
              <div
                className="frame frame--split frame--lit span-6"
                role="img"
                aria-label="El deploy de apps/form: el repo de GitHub, Vercel y Supabase conectados, y el cron diario que se conecta a /api/ping"
              >
                <div className="stage">
                  <div className="at-rise fit" style={{ '--fit-max': '440px', '--ay': '40px' }}>
                    <div className="ui ui-panel ui-apps" data-ui="integrations">
                      <div className="ui-head">
                        <div className="ui-title">Deploy de apps/form</div>
                        <span className="ui-spacer" />
                        <div className="ui-meta" data-apps-count="">
                          3 conectados
                        </div>
                      </div>
                      <ul className="ui-apps__list">
                        {DEPLOY_APPS.map((app) => (
                          <li
                            className={app.target ? 'ui-app' : 'ui-app is-on'}
                            data-apps-target={app.target ? '' : undefined}
                            key={app.name}
                          >
                            <span className="ui-logo ui-logo--sm">
                              <img src={asset('assets/icons/' + app.icon)} alt="" width={20} height={20} />
                            </span>
                            <span className="ui-app__text">
                              <span className="ui-app__name">{app.name}</span>
                              <span className="ui-app__sub">{app.sub}</span>
                            </span>
                            <span className="ui-app__state">
                              <span className="ui-chip ui-app__on">Conectado</span>
                              <button className="ui-btn ui-btn--ghost ui-btn--sm ui-app__connect" type="button" tabIndex={-1}>
                                <span className="ui-spin ui-app__spin" aria-hidden="true" />
                                <span>Conectar</span>
                              </button>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <ol className="span-6 start-7 deploy__steps">
                {DEPLOY_STEPS.map((step, i) => (
                  <li key={step.title}>
                    <h3>
                      <span className="step-num">{i + 1}</span>
                      {step.title}
                    </h3>
                    <p>{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="section bg-dusk" id="preguntas" aria-labelledby="preguntas-h">
          <div className="wrap">
            <div className="grid">
              <div className="span-5 split-col">
                <h2 id="preguntas-h">Preguntas sobre el sorteo</h2>
                <p className="t-lead">Lo que conviene saber antes de usarlo en tu evento.</p>
                <a className="link" href={EMAIL}>
                  Escribir por email
                </a>
              </div>
              <div className="faq span-6 start-7">
                {FAQ.map((item) => (
                  <div className="faq__item" key={item.q}>
                    <h3>{item.q}</h3>
                    <p>{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">El código de OpenRuleta, abierto en GitHub</h2>
              <p className="t-small muted">Licencia MIT. Proyecto de portfolio de Lorenzo Graizzaro.</p>
            </div>
            <a className="btn btn--primary btn--xl btn--wide" href={REPO}>
              {MAIN_ACTION}
              {ARROW}
            </a>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href="#top">
                  <Logo />
                  OpenRuleta
                </a>
                <p className="footer__lede">Sorteos para eventos, de la inscripción a la rueda.</p>
              </div>
              <div className="span-2 start-7 footer__col">
                <h3>Producto</h3>
                <ul>
                  <li>
                    <a href="#rueda">Rueda</a>
                  </li>
                  <li>
                    <a href="#evento">Inscripciones</a>
                  </li>
                  <li>
                    <a href="#como-funciona">Apps</a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Instalación</h3>
                <ul>
                  <li>
                    <a href="#instalar">Correlo local</a>
                  </li>
                  <li>
                    <a href="#deploy">Deploy del formulario</a>
                  </li>
                  <li>
                    <a href="#preguntas">Preguntas</a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Autor</h3>
                <ul>
                  <li>
                    <a href={PORTFOLIO}>Portfolio</a>
                  </li>
                  <li>
                    <a href={EMAIL}>Escribir por email</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 OpenRuleta · Licencia MIT</span>
              <div className="socials" />
              <span>Los nombres y logos de productos son marcas de sus dueños.</span>
            </div>
          </div>
        </div>
      </footer>

      <nav className="actionbar" aria-label="Acciones rápidas">
        <a className="btn btn--primary" href={REPO}>
          {MAIN_ACTION}
        </a>
      </nav>
    </>
  );
}
