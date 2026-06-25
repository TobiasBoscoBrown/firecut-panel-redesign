# FireCut Panel — Result-First UX Redesign

An interactive prototype redesigning the **FireCut** plugin panel that docks inside Adobe Premiere Pro. Built as a product/UX work sample by **Tobias Brown**.

> Unsolicited concept exploration — not affiliated with FireCut.

## The thesis
The current panel front-loads configuration (thresholds, padding) **before** the editor sees any result, creating a slow loop: tune blind → run → undo → re-tune. This redesign is **result-first**: run instantly with smart defaults, show proposed cuts on a mini-timeline, then refine with one live **Sensitivity** slider that re-previews cuts in place.

## Five simplifications
1. **Result-first** — run before you configure.
2. **One live Sensitivity slider** — re-previews more/fewer cuts live, no blind tuning.
3. **One primary action per tool** — reduced choice overload.
4. **Progressive disclosure** — advanced knobs collapsed by default.
5. **Consistent state model** — every tool shares run → progress → result → undo.

## The flagship interaction
Open the **Silence** tool → **Analyze & cut silences** → drag **Sensitivity**. The mini-waveform re-dims removed segments and the "Removed X:XX across N cuts" numbers update in real time.

## Stack
Vite + React + TypeScript + Tailwind CSS 3.4.17.

```bash
npm install
npm run dev      # local dev
npm run build    # production build
```
