# Recognition logos

Drop the institution logo image files here, named exactly:

- `mit.png` — MIT
- `harvard.png` — Harvard
- `first.png` — FIRST

They render in the Recognition section (`src/components/Awards.astro`).
Until a file is present, a text fallback (MIT / H / FRC) is shown instead.

Notes:
- Square-ish or transparent PNGs look best; the tile background is near-black
  (#0a0a0b), so black-background logos blend in cleanly too.
- Other formats work if you also update the `src` extension in Awards.astro.
