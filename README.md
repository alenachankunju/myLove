# Our Little Universe 🌙

A private, single-page romantic surprise site — a sequence of animated
scenes: landing → handwritten letter → memory timeline → reasons you make
me blush → floating hearts → a password-locked secret gift → a bucket
list → a final starlit confession.

Built with React + TypeScript + Vite, [Tailwind CSS v4](https://tailwindcss.com/),
[Framer Motion](https://www.framer.com/motion/) for animation, and
[canvas-confetti](https://www.kirilv.com/canvas-confetti/) for the finale.

## 1. Personalize it — edit one file

**Everything you need to change lives in [`src/content.ts`](src/content.ts).**
No other file needs touching. It covers:

- Her name, your signature, the date you met
- The landing greeting/subtitle
- The full handwritten letter text
- The memory timeline cards (swap in real photos/dates/stories)
- The 10 "reasons you make me blush" (already filled — edit freely)
- The floating-hearts tap threshold + hidden message
- The secret gift's password hints, hint text, and photo list
- The bucket list items
- The "read when u miss me" notes
- The final headline + closing message

## 2. Add your media

Drop files into `public/media/` (see `public/media/README.txt`):

| File | Used for | Referenced in |
|---|---|---|
| `our-song.mp3` | background music toggle | `songSrc` in `content.ts` |
| `rain.mp3` | looping rain ambience (Rain toggle) | `rainSoundSrc` in `content.ts` |
| `first-photo.jpg` | Memory Timeline photo | `memories[].image` in `content.ts` |
| `1.jpg` ... `5.jpg` (any filenames/count) | swipeable photos revealed in the Secret Gift scene | `giftPhotos` in `content.ts` |

Any of these can be left out — the site just quietly skips what's missing
(no broken UI, no crash).

## 3. Run it locally

```bash
npm install
npm run dev
```

Open the printed `localhost` URL — resize your browser or open dev tools'
device toolbar to check the phone layout (it's mobile-first).

## 4. Build & share it with her

```bash
npm run build
```

This outputs a static site to `dist/` — no server/backend required. Ways
to get it in front of her:

- **Fastest, free, private-by-default:** drag the `dist/` folder onto
  [Netlify Drop](https://app.netlify.com/drop) or run `npx vercel deploy`
  inside `dist/`. You get a private URL to text her.
- **GitHub Pages:** push this repo, then serve `dist/` via Pages
  (`vite.config.ts` already sets `base: './'` so it works from a
  subpath).
- **Just for her phone, no hosting:** zip `dist/` and open `index.html`
  directly in her mobile browser — everything is relative-pathed and
  works offline except the Google Fonts import.

## Notes on a couple of scenes

- **Secret Gift password:** matches are case-insensitive against the
  `giftPasswordHints` array in `content.ts` — add every format she might
  type (`"14 feb"`, `"feb 14"`, `"14/02/2023"`, etc.) so she doesn't get
  stuck guessing formatting instead of the actual date.
- **Vibration on the final "Press once" button** only works over HTTPS
  on Android Chrome-family browsers with the Vibration API; it's a no-op
  everywhere else (including iOS Safari), which is expected — the
  confetti + music + message still play.
- **Rain toggle** in the bottom control dock is a manual switch (there's
  no weather API wired up) — turn it on yourself if it's actually raining
  where she is, per the original idea. It also plays a looping rain
  ambience from `public/media/rain.mp3` while active.
