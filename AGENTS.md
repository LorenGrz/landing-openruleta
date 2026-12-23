# AGENTS.md

Single source of truth for humans and AI agents working on this repo. Moved here from CLAUDE.md on 2026-10-10 by `project-init`'s adopt mode - if this file and the code disagree, the code wins, fix this file.

## Documentation map (read this instead of the code)

1. `AGENTS.md` (this file) - map, how we work, workflow contract.
2. `.agents/CONTEXT.md` - current stack/architecture snapshot and repo facts.
3. `docs/plans/HANDOFF.md` - current state and how to resume, read first if work is mid-flight.
4. `docs/decisions/` - ADRs: why a non-trivial trade-off was decided the way it was.

# Contexto del proyecto

Landing estática de portfolio para **OpenRuleta** (repo aparte,
`LorenGrz/OpenRuleta`): toolkit de sorteo self-hostable con Next.js + Supabase —
un formulario público de inscripción (deployable) y una rueda de ganadores para
el operador (local o con HTTP Basic Auth). Este repo **no tiene lógica propia** —
solo enlaza al repositorio y muestra capturas. Next.js 16 con `output: 'export'`,
deploy automático a GitHub Pages en cada push a `master`
(https://lorengrz.github.io/landing-openruleta/).

Repo hermano del mismo patrón (landing estática + app aparte): también hay
`landing-booklibre`, `landing-frauddetector`, `landing-humandetector`,
`landing-prioria`, `landing-serverlessscanner`, `landing-studyquest`.

## Notas

- Paleta clara de OpenRuleta (`packages/ui/src/theme.css` del repo de la app):
  blanco, `tint` `#eef2fb`, `ink` `#0b1220` y el azul `primary` `#2563eb`, en
  `tailwind.config.ts` con los mismos nombres. Fuente Montserrat (400-700), la
  misma que cargan las dos apps. Logo: el ícono de la rueda de la app
  (`apps/*/src/app/icon.svg`), copiado a `public/icon.svg` (también favicon).
- Solo capturas reales, nada de pantallas armadas con HTML. Las tres de
  `public/` son copias de `docs/` del repo de la app (no hay app en vivo para
  capturar): `wheel.png` (hero, con datos de ejemplo: figuras históricas),
  `winner.png` (`docs/winner-modal.png`, "3 pasos") y `form-ticket.png`
  (el ticket de confirmación del form, "Lo que trae"). `docs/form.png` de la
  app no se usa: dice "Last 3 digits of your ID" y la app ya guarda el
  documento completo.
- No hay demo en vivo: la acción principal es "Ver el código" (el repo).
- El dato del evento (Data Saturday LATAM Argentina 2026, unas 300 personas
  anotadas desde el celular) sale del README de la app y va en la línea chica
  del hero. Los 1000 de la prueba de carga no están en el repo de la app y
  quedaron fuera.

## Diseño (molde de la landing de truco)

A pedido de Loren (2026-12-22) la página sigue el molde de
`landing-anotadortruco`: sencilla, solo lo que la app hace para quien la usa.
Sin diagramas, stack, instalación, deploy, preguntas ni efectos.

- Secciones (`app/page.tsx`): header (ícono + nombre + "Ver el código"), hero
  (h1, bajada, botón, dato del evento y la rueda), `#como-funciona` ("Un sorteo
  en 3 pasos" + `winner.png`), `#funciones` ("Lo que trae OpenRuleta", 4
  tarjetas + `form-ticket.png`) y el cierre con el footer en una pantalla. No
  hay sección de capturas: las tres ya se usan arriba.
- Tailwind CSS 3 (`tailwind.config.ts`, `postcss.config.js`). `app/globals.css`
  tiene los tokens que lee la capa de movimiento (`--bg`, `--ink`, `--action`...),
  las secciones de una pantalla (`.section` con `--h`/`--hm`) y los botones
  (píldora azul, como el Spin de la rueda).
- Del kit taste queda solo `public/assets/motion/` (copias sin tocar):
  `motion.css` en el `<head>`, el script `ENTER` del layout y `motion.js`, que
  `components/KitMotion.tsx` carga después de hidratar.
- `components/Shot.tsx`: captura real en un marco de ventana simple.
- `basePath`: `next.config.js` lo pone solo en Actions (y pasa
  `GITHUB_ACTIONS` al cliente con `env`); todo archivo de `public/` va con el
  prefijo `BASE` de `lib/base.ts`.

## Última revisión

2026-12-22 — rehecha con el molde de la landing de truco: Tailwind con la
paleta de la app, Montserrat, ícono de la rueda; fuera el kit taste salvo
`motion/`, los diagramas, el stack, instalación, deploy y preguntas.

2026-12-16 — solo contenido real: fuera los mocks HTML (permisos de la anon
key, checklist de config, terminal, panel de deploy) y la barra de ventana del
hero; el hero muestra el ticket real; Node 24+, documento completo y el póster
QR (`pnpm poster` + Show QR) según el repo de la app.

2026-12-15 — rediseño con el taste skill: kit en `public/assets/`, sin
Tailwind, copy reescrito con los mismos datos.

2026-09-07 — el número destacado pasa a 1000 (prueba de carga); los ~300 del
evento quedan como contexto.

## Workflow contract

These rules describe this repo's CURRENT reality, detected by `project-init`'s `adopt.sh` on 2026-10-10 - not an aspiration. If a row says "nothing (convention only)", that rule is not mechanically enforced today.

| Rule | Documented | Enforced by |
|---|---|---|
| Single branch flow - `master` is both base and release branch | this section | nothing (convention only) |
| Branch names observed: fix/ (1) | this section | nothing (convention only) |
| PRs merged into `master` via merge commit (1 of last 3 commits are merges) | this section | nothing (convention only) |
| ~100% of the last 2 commit subjects on `master` are Conventional Commits | this section | nothing (convention only) |
| CI: Deploy to GitHub Pages (deploy.yml): push,workflow_dispatch | this section | nothing requires it to pass before merge |
| Repo allows: squash=true, merge-commit=true, rebase=true; delete-branch-on-merge=false | this section | GitHub repo settings (`gh repo view`) |

Changing any rule above: update this table and every enforcement point in the same change, and record it in `docs/decisions/`.

### Recommended (not enforced yet)
- Branch protection on `master` (required status checks, no force-push).


## Documentation rules

- Any decision with a real trade-off (architecture, a hard-to-reverse library/service choice, data model, security trade-off) gets a new ADR under the ADR directory above.
- When work pauses mid-flight, update `docs/plans/HANDOFF.md` before stopping, not after.
- A change that alters architecture, env vars, commands, or deploy updates `AGENTS.md` and `.agents/CONTEXT.md` in the same change.
- Changing any "Workflow contract" rule updates every enforcement point in the same change, per that section above.
