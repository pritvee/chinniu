# A Little World for Her

An interactive birthday scrapbook built with React 18, Vite, Framer Motion, GSAP and Lucide.

## Run locally

```sh
npm install
npm run dev
```

Open the URL printed by Vite. Music starts only when the music button is pressed.

## Personalise

Edit `src/content.js` to change the 18 reasons, timeline entries, letters, quotes, birthday message and wish. Timeline entries can include a `date` field and a `photo` number. Photos live in `public/photos` and the original instrumental loop is in `public/music`. Replace the audio file to use another track. The six supplied images were resized and compressed without altering facial features.

The original instrumental was generated locally with `python scripts/generate-music.py`. No external recordings are used. Fonts are bundled locally.

## Build and deploy

```sh
npm run build
npm run preview
```

For Vercel, import the repository and set the project root to `birthday-surprise` if the repository contains this directory. Select Vite, use `npm run build` as the build command and `dist` as the output directory. No environment variables or backend are required.

The photos and letters are included in the deployed site and will be publicly accessible to anyone with its URL. Review that before publishing.

## Browser checks

With Google Chrome installed, run `npx playwright test` to check the desktop and mobile layouts and key interactions.

