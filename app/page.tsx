import type { CSSProperties } from 'react';
import Image from 'next/image';
import { Shot } from '@/components/Shot';
import { BASE, PORTFOLIO_URL, REPO_URL } from '@/lib/base';

// Every line is backed by the app (LorenGrz/OpenRuleta: README, packages/config, apps/form,
// apps/ruleta) and its real screenshots in public/ (copies of the app's docs/).
const STEPS = [
  {
    title: 'Proyectá el QR del formulario',
    body: 'Show QR, en la rueda, lo muestra en pantalla completa. Cada uno se anota con nombre, email y documento.',
  },
  {
    title: 'Girá la rueda',
    body: 'Cada participante es un segmento, y la lista suma a los nuevos inscriptos cada pocos segundos.',
  },
  {
    title: 'Confirmá el ganador y su premio',
    body: 'El premio viene cargado con el título del sorteo. El ganador sale del bombo para las vueltas siguientes.',
  },
];

const FEATURES: { title: string; body: string }[] = [
  {
    title: 'Rechaza las inscripciones repetidas',
    body: 'Cada email entra una sola vez, y el celular que ya se anotó ve su ticket en vez del formulario.',
  },
  {
    title: 'Sortea varios premios de un giro',
    body: 'Cargás los premios con cantidad y sponsor, y un giro saca a todos los ganadores de uno.',
  },
  {
    title: 'Cambia la rueda por otros modos',
    body: 'El mismo sorteo se puede mostrar como tragamonedas, grilla o plinko.',
  },
  {
    title: 'Exporta los ganadores a CSV',
    body: 'Con nombre, email, documento, premio y sponsor, para coordinar cada entrega.',
  },
];

/** Screens per section at 1440x900 (--h) and on a phone (--hm). */
const screens = (h: number, hm = h) => ({ '--h': h, '--hm': hm }) as CSSProperties;

function CodeButton() {
  return (
    <a href={REPO_URL} className="btn btn--primary">
      Ver el código
    </a>
  );
}

export default function Home() {
  return (
    <>
      <header className="nav absolute inset-x-0 top-0 z-10">
        <div className="wrap flex items-center justify-between gap-4 py-5">
          <a href="#contenido" className="skip-link">
            Saltar al contenido
          </a>
          <span className="flex items-center gap-3 text-xl font-bold">
            <Image src={`${BASE}/icon.svg`} alt="" width={36} height={36} />
            OpenRuleta
          </span>
          <CodeButton />
        </div>
      </header>

      <main id="contenido">
        {/* Hero: the name, the pitch, the main action and the wheel itself. */}
        <section
          className="hero relative flex min-h-[100svh] flex-col pt-24 lg:pb-16 lg:pt-32"
          style={screens(1)}
          data-enter
          aria-labelledby="hero-h"
        >
          <div className="wrap flex min-h-0 flex-1 flex-col gap-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-center lg:gap-16">
            <div className="hero-text flex flex-col items-start gap-6">
              <h1 id="hero-h" className="text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.04]">
                Sorteo para eventos <span className="text-primary">con inscripción por QR</span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-ink/80">
                La gente se anota desde el celular escaneando un QR y vos sorteás en una rueda proyectada en el
                evento. Los ganadores quedan con su premio.
              </p>
              <CodeButton />
              <p className="text-sm text-ink/80">
                Se usó en vivo en Data Saturday LATAM Argentina 2026, con unas 300 personas anotadas desde el celular.
              </p>
            </div>
            <div className="hero__media">
              <Shot
                file="wheel.png"
                alt="La rueda de OpenRuleta con doce participantes, el botón Spin y la lista de participantes al costado."
                width={1204}
                height={983}
                priority
              />
            </div>
          </div>
        </section>

        {/* How a draw goes */}
        <section id="como-funciona" className="section bg-tint" style={screens(1, 2)}>
          <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-start lg:gap-16">
            <div>
              <h2 className="text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight">Un sorteo en 3 pasos</h2>
              <p className="mt-4 max-w-xl text-lg text-ink/80">
                Para anotarse no hace falta cuenta ni app: el formulario se abre en el navegador del celular.
              </p>
              <ol className="mt-10 flex flex-col gap-8">
                {STEPS.map((step, i) => (
                  <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-x-5">
                    <h3 className="contents">
                      <span className="row-span-2 text-3xl font-bold leading-none text-primary">{i + 1}</span>
                      <span className="text-lg font-semibold">{step.title}</span>
                    </h3>
                    <p className="col-start-2 mt-1 text-ink/80">{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>
            <Shot
              file="winner.png"
              alt="Ventana de ganador de OpenRuleta: Hedy Lamarr con el documento enmascarado, el premio ya cargado con el título del sorteo y los botones para confirmar o volver a girar."
              width={1078}
              height={824}
              className="lg:mt-2"
            />
          </div>
        </section>

        {/* Features */}
        <section id="funciones" className="section" style={screens(1, 2)}>
          <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-start lg:gap-16">
            <div>
              <h2 className="text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight">Lo que trae OpenRuleta</h2>
              <p className="mt-4 max-w-xl text-lg text-ink/80">
                Un formulario para el celular de cada participante y una rueda para la pantalla del evento.
              </p>
              <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4">
                {FEATURES.map((f) => (
                  <li key={f.title} className="rounded-3xl border border-input-border bg-tint p-5 sm:p-6">
                    <h3 className="text-lg font-semibold leading-snug">{f.title}</h3>
                    <p className="mt-1.5 text-ink/80">{f.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <Shot
              file="form-ticket.png"
              alt="Confirmación del formulario de OpenRuleta: el ticket de Alex Doe con el documento enmascarado, el estado confirmado y el aviso de una inscripción por persona."
              width={1078}
              height={824}
              className="lg:mt-2"
            />
          </div>
        </section>
      </main>

      {/* The close and the footer, one last screen */}
      <footer className="footer closing section bg-tint" style={screens(1)} aria-labelledby="close-h">
        <div className="wrap flex flex-1 flex-col justify-between gap-16">
          <div className="closing__cta grid items-start gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 id="close-h" className="max-w-3xl text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight">
                Armá el sorteo de tu próximo evento
              </h2>
              <p className="mt-4 max-w-xl text-lg text-ink/80">
                OpenRuleta es open source, con licencia MIT. El README explica cómo instalarlo y subir el formulario.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <CodeButton />
              </div>
            </div>
            <Image src={`${BASE}/icon.svg`} alt="" width={240} height={240} className="hidden lg:block" />
          </div>
          <div className="closing__links flex flex-col gap-4 border-t border-input-border pt-8 text-sm text-ink/80 sm:flex-row sm:items-center sm:justify-between">
            <p>Proyecto de portfolio de Lorenzo Graizzaro.</p>
            <a href={PORTFOLIO_URL} className="btn btn--secondary self-start sm:self-auto">
              Ver el portfolio
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
