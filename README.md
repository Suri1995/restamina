# Ember & Leaf (Next.js + TypeScript + Tailwind CSS)

Intermittent fasting & healthy diet landing page.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure
- `app/layout.tsx`, `app/page.tsx`: App Router entry; page composes the section components
- `app/globals.css`: Tailwind directives, `.w` container (`max-w-7xl`), and the design system (tokens in `:root`, section styles, animations)
- `tailwind.config.ts`: theme colors and fonts (`deep`, `deep2`, `sage`, `gold`, `forest`; `font-display`, `font-sans`)
- `components/`: one file per section
  - Interactive (client) components with React state: `Methods`, `Compare`, `Tracker`, `EnergyChart`, `EatingWindow`, `Quiz`, `Myths`, `StreakCard`, `Newsletter`, `CommandPalette`
  - `PageFX.tsx`: scroll/pointer effects layer (reveal, parallax, scroll-driven sections, tilt, cursor ring, particles). All listeners are cleaned up on unmount.
  - Static sections: `Hero`, `Stats`, `Types`, `BodyScrolly`, `Nutrition`, `PlateDonut`, `Pillars`, `Banner`, `SampleDay`, `Plan`, `Safety`, `Faq`, `Footer`
- `lib/data.ts`: fasting methods (`P`) and quiz content; edit here to change them everywhere
- `lib/fx.ts`: `selectMethod()` helper and confetti
- `public/images/`: the two photos

## Notes
- Fonts (Fraunces, Manrope) load from Google Fonts via `@import` in `globals.css`.
- Press Ctrl/Cmd+K for the command palette.
- Health content is general information, not medical advice.
