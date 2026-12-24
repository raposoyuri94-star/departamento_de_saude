# A Christmas gift

Use Node.js 22.12+ and npm. From the project folder run

```sh
npm install
npm run dev
```

Open the URL Vite prints. Click or tap the present, or focus it with Tab and press Enter or Space. The card flips automatically. Replay returns to the gift.

## Personalize

Edit `recipientName`, `message`, `signOff` (“Com carinho,”) and `senderName` in `src/config.ts`. Append `?to=Ana%20Maria` to the site URL to show “Olá, Ana Maria!” for that visitor. The name is visible in the shared link.

For optional music, place your own licensed track in `public/music.mp3` and set `musicPath` to `"music.mp3"`. Playback starts only after the visitor enables it. An empty path hides the control. No audio is included.

## Deploy

Run `npm run build` to type-check and generate `dist/`. Check it locally with `npm run preview`.

- On Netlify or Vercel, import the repository, use `npm run build` and publish `dist`.
- For GitHub Pages, publish the contents of `dist/` at the root of a `gh-pages` branch and select that branch and root folder in Settings → Pages. Relative asset paths support repository subdirectories.

Rebuild after editing the configuration.
