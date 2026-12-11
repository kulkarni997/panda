# Pooki Birthday Website

A Next.js birthday surprise with a dreamy pastel theme, animated original SVG characters, a diagonal heart-thread, confetti, and a two-stage music player.

## Run locally
1. Install Node.js 18.17+.
2. In this folder run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.

## Add your music
Place your audio files in `public/audio/` with these exact names:
- `first-song.mp3` — intro birthday song
- `baby-voice-song.mp3` — song for the opened surprise

The browser blocks audio autoplay until a visitor interacts with the page. The OPEN button starts the surprise track; the sound toggle can mute/unmute.

## Customize
- Main message and headings: `app/page.tsx`
- Colors, positions, animation: `app/globals.css`
- The characters are inline SVGs in `app/page.tsx`, so no external image asset is needed.
