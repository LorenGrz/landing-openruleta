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

- Paleta azul/blanca que sigue los tokens de OpenRuleta
  (`packages/ui/src/theme.css`), pasada por `start.mjs brand` del taste skill
  (ver "Diseño"). Fuente Instrument Sans + DM Mono: taste veta Montserrat.
- Solo capturas reales, nada de pantallas armadas con HTML. Las tres de
  `public/` son copias de `docs/` del repo de la app (no hay app en vivo para
  capturar): `form-ticket.png` (hero, el ticket de confirmación del form),
  `wheel.png` (`#rueda`, con datos de ejemplo: figuras históricas) y
  `winner.png` (`docs/winner-modal.png`, card de ganadores). `docs/form.png`
  de la app no se usa: dice "Last 3 digits of your ID" y la app ya guarda el
  documento completo.
- Secciones: hero, `#rueda`, `#evento`, `#como-funciona` (fila 1: captura del
  ganador y diagrama de `participants`; fila 2: dos cards de texto),
  `#instalar`, `#deploy` (cuatro pasos), `#preguntas`, footer.
- El dato del evento (Data Saturday LATAM Argentina 2026, ~300 inscripciones en
  simultáneo) es el uso real y va nombrado, a pedido de Loren. Los 1000 son una
  prueba de carga posterior; la landing muestra los 1000 como número destacado y
  los ~300 como contexto del evento — sin dar a entender que 300 sea un tope.

## Diseño (taste skill 2.5.1)

La página se rediseñó con el taste skill (`design-taste-frontend`) sobre el
mismo Next 16 con export estático. Tailwind se sacó: el kit del skill es el único
sistema de diseño.

- Kit en `public/assets/`: copias sin editar de `<skill>/assets/` (system, ui y
  sus fragmentos, motion, backgrounds, layout, diagrams, effects, moments, icons).
  El gate falla si se editan (`kit-edited`); los ajustes van en `public/page.css`.
- `app/layout.tsx` enlaza los CSS del kit, el bloque `:root` que imprimió
  `start.mjs brand --page software --bg "#f6f8fc" --ink "#0b1220" --accent "#2563eb"
  --surface "#ffffff" --muted "#5b6472" --type instrument --radius soft`, las flags
  del head y `backgrounds.js`. `components/KitScripts.tsx` agrega los módulos del
  kit (system, motion, layout, diagrams/mount) en un `useEffect`, después de
  hidratar, porque modifican el DOM.
- `basePath`: `next.config.js` lo pone solo en Actions; los archivos de `public/`
  pasan por `asset()` de `app/base.ts`, que agrega el mismo prefijo.
- Deal: hero `centred` con `painterly-landscape` detrás de la captura del ticket,
  nav `nav-centre`, footer `footer-dark` con `close-type`, ritmo `space`, botones
  `solid`, ground `sand`, `bg-band` en
  `#como-funciona` y `bg-dusk` en `#preguntas`. Sin fragmentos `ui/` del kit
  (eran mocks de la app) y sin `gradient-mesh` (solo los sostenía). Moments: `liquid-type` en
  `#evento` y `marquee-row` (el stack) al pie de `#instalar`.
- Logo: el dado (`casino` de Material Symbols) que ya usaba la landing, en
  `components/Logo.tsx` y `public/favicon.svg`. Los íconos de herramientas los
  bajó `icons.mjs scan` a `public/assets/icons/`.
- La captura de la rueda sigue siendo la de datos de ejemplo, pero la página ya
  no lo aclara en una nota (taste no admite notas de muestra).

### Volver a correr el gate

Node 22, como el CI. `S` es la carpeta del skill
(`~/.claude/skills/design-taste-frontend`).

```bash
npm run build                      # siempre antes del gate: revisa out/
node $S/scripts/gate.mjs out/index.html
# sin .taste-skill/ (otro clon), armarlo primero:
node $S/scripts/gate.mjs --start out/index.html --root out --kind software \
  --category "sorteo para eventos" --primary "Ver el repo en GitHub"
```

Los waivers van en `.taste-skill/waivers.json`, cada uno con su motivo.
`.taste-skill/` y `shots/` están en `.gitignore`.

## Última revisión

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
