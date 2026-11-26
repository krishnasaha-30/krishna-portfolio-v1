# Krishna Saha Portfolio

A one-page portfolio plus project case-study pages, built with Next.js 16
(App Router), TypeScript, Tailwind CSS v4 and lucide icons.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Make it yours

Everything shown on the site lives in **`src/lib/data.ts`**:

- `profile` — name, role, intro, photo, resume path, email, phone, WhatsApp and
  social links.
- `about` — the three About blocks (journey, work you enjoy, off duty).
- `skillLayers` — skill categories and the proficiency value (0–100) used by the
  bars.
- `education` / `experience` — timeline entries. Remove entries you do not need.
- `projects` — card content, stack, live/GitHub links, features, challenges and
  future plans.

### Photo

The professional photo is at `public/images/professionalPhoto.jpg` and is
referenced by `profile.image`. Replace the file (keep the name) or point
`profile.image` at a new file in `public/`.

### Project images

Each project has an `image` field. Leave it empty (`""`) to use the generated
browser-mockup cover, or set it to a screenshot in `public/` (for example
`"/images/booknook.png"`). Screenshots look best at 1600×1000.

### Resume

`public/resume.pdf` is the file the Download Resume buttons serve, and
`/resume` renders the same content as a print-friendly page.

After changing your data, regenerate the PDF from the running site:

```bash
# Chrome or Edge, with the dev server running on port 3000
"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new ^
  --no-pdf-header-footer ^
  --print-to-pdf="public/resume.pdf" http://localhost:3000/resume
```

You can also open `/resume` in a browser and use **Print → Save as PDF**.

### Site URL

Set `NEXT_PUBLIC_SITE_URL` (for example `https://your-name.vercel.app`) in your
hosting environment so social share images and metadata resolve to the live
domain.

## Structure

- `src/app` — layout, home page, `projects/[slug]` case studies, `resume`,
  not-found page, metadata
- `src/components` — navbar, footer, background, project cover, `home/*` sections
- `src/lib` — data, types, shared class strings

## Deploy

The site is a static-friendly Next.js app. Push the repository to GitHub and
import it on Vercel (or any Node host) — no environment variables are required
to build.
