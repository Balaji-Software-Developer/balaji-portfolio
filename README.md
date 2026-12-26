# Balaji S – 3D Portfolio

Red-and-black 3D portfolio built on the Glass Shard template.

- **client/**: React + TypeScript + Vite + Three.js + GSAP + Tailwind (the website)
- **server/**: Node.js + Express (saves contact-form messages, serves the built site)
- **portfolio.html**: the whole site in one file. Double-click to open, no install needed.

## 1. Run it in VS Code

You need **Node.js 18 or newer** (check with `node -v`).

1. Unzip, then open the `balaji-portfolio` folder in VS Code (File > Open Folder).
2. Open the terminal (Ctrl + `) and run:

```
npm run install:all
npm run dev
```

3. Open **http://localhost:5173**. The website runs on port 5173 and the server on port 5000.
   Vite forwards `/api` calls to the server automatically.

## 2. Change the text

All text is in **`client/src/data/portfolioData.ts`**: name, hero, loader line, about, skills,
tech stack, projects, "What I do" rows, numbers and contact details.

To show **View Live / View Code** buttons on a project, add `liveUrl` and/or `repoUrl` to it, for example:

```ts
repoUrl: 'https://github.com/balaji842/watchub',
```

## 3. Change the images

All images are in **`client/public/`**.

| File | What it is | Size |
|---|---|---|
| `assets/hero-red-bg.jpg` | Hero image seen through the 3D glass. Put yourself on the RIGHT side. | 1920 × 1080 |
| `media/profile.webp` | Photo on the swinging About card | 900 × 1125 (4:5) |
| `assets/thumbnails/project-<n>-1/2/3.jpg` | 3 screenshots per project (the card cycles through them) | 1280 × 720 |

Right now the hero shows a red data globe and the About card shows a "BS" monogram.
To make the hero with your own photo, upload a clear photo of your face to ChatGPT (image generation) with this prompt,
then save the result as `client/public/assets/hero-red-bg.jpg`:

```
Using the attached photo, create a cinematic 16:9 (1920x1080) portrait of this exact person.
Keep the face, hairstyle and skin tone identical to the photo.
- Subject: waist-up, in smart professional clothing, looking at the camera with a calm confident smile.
- Position: subject on the RIGHT third of the frame. The LEFT two-thirds must stay empty (for website text).
- Background: deep black-to-crimson swirling smoke, glowing red rim light around the hair and shoulders, tiny floating red embers.
- Style: dramatic, high contrast, photorealistic, sharp focus, no text, no watermark, no logos.
```

For the About photo, use a 4:5 portrait with a dark-red background and save it as `client/public/media/profile.webp`
(if you use a .jpg, also change `ABOUT.portrait` in `portfolioData.ts`).

Real project screenshots work best: replace the `project-<n>-<1..3>.jpg` files with the same names.

## 4. Make a new single HTML file

After changing text or images:

```
npm run build:single
```

This writes a fresh **`portfolio.html`** in the main folder with all images embedded.
In that file the contact form opens the visitor's email app, because there is no server.

## 5. Contact form

On the running site, messages are saved to **`server/data/messages.json`**.
To read them in the browser, start the server with an admin key:

```
# Windows PowerShell
$env:ADMIN_KEY="choose-a-secret"; npm start
# macOS / Linux
ADMIN_KEY=choose-a-secret npm start
```

Then open `http://localhost:5000/api/messages?key=choose-a-secret`.
If the server can't be reached, the form falls back to opening the visitor's email app.

## 6. Production build and deploy

```
npm run build   # builds client/dist
npm start       # Express serves the site + API on http://localhost:5000
```

- **Render / Railway** (site + contact API): build command `npm run install:all && npm run build`, start command `npm start`.
- **Netlify / Vercel / GitHub Pages** (static only): deploy `client/dist`. The form then uses the email fallback.
  Or just upload `portfolio.html`.

## Scripts (run from the main folder)

| Command | What it does |
|---|---|
| `npm run install:all` | Installs root, client and server packages |
| `npm run dev` | Runs the website (5173) and the server (5000) together |
| `npm run build` | Production build into `client/dist` |
| `npm start` | Starts the Express server (serves `client/dist` if it exists) |
| `npm run build:single` | Writes the standalone `portfolio.html` |
