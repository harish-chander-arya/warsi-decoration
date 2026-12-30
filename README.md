# Warsi Decoration — Website

A static, multi-page website for Warsi Decoration, Saidapur, Satara. Built with semantic HTML, custom CSS, Vite, GSAP ScrollTrigger and a custom Three.js bungalow. All site media and fonts are local; there are no CDN or API dependencies in the published build.

## Run the source

Install Node.js 20.19+ or a current Node LTS.

```bash
npm install
npm run dev
```

Open the Local URL printed by Vite. For a production build:

```bash
npm run build
npm run preview
```

## Use the ready-to-host build

The `dist/` directory is the prebuilt website. Serve that folder with any static web host. For local preview without installing npm dependencies (Python 3 required):

```bash
cd dist
python -m http.server 8080
```

Open http://localhost:8080/ in a browser. Do not open the HTML files with file:// because the application uses ES modules and root-relative URLs.

## Deploy on Vercel

1. Extract the ZIP and open the `warsi-decoration` folder.
2. Create a GitHub repository and commit the project source. The .gitignore excludes node_modules and dist; that is intentional.
3. In Vercel, import the repository as a Vite project.
4. Install: `npm install`. Build: `npm run build`. Output: `dist`.
5. Deploy. A vercel.json is included with those build/output settings.

## Pages

- `/` — Homepage: hero, overview, service navigation, interactive bungalow, motion section, gallery preview and enquiry CTA.
- `/about/` — About Warsi Decoration, design principles and project process.
- `/services/` — seven service categories with descriptions and contact links.
- `/gallery/` — 78 photos and 19 videos; category filters, load more, lightbox, video playback.
- `/contact/` — the business-card contact numbers, location link and validated WhatsApp enquiry form.

## Editing content

- `src/content.js`: services and primary business information.
- `src/layout.mjs`: templates and copy for every page. Run `npm run generate` after editing, or just use `npm run build`.
- `src/style.css`: all responsive layouts, palette, typography and styling.
- `src/main.js`: GSAP animations, gallery, video playback, mobile navigation, contact and ambient video.
- `src/model.js`: Three.js camera, lighting, raycasting and rendering.
- `src/residence.js` builds the architecture and furnishings from original geometry.
- `src/rooms.js` maps each room to services and local photos.
- `src/showroom.js` and `src/showroom.css` handle scroll animation, controls and the fallback photo tour.
- `src/media.json`: image and video manifest.
- `public/media/`: all included website photos, compatible compressed MP4 clips and poster thumbnails.
- `public/fonts/`: local open-source fonts and licenses.

## Content & verification notes

- Business name, Saidapur/Satara address, phone numbers and service categories are transcribed from the supplied visiting card photos. The English spelling of names and transliteration of “cera board,” “patra finish,” etc. should be confirmed by the client before publication.
- WhatsApp enquiry opens a prefilled message addressed to +91 84298 75516; the visitor reviews and sends it. No backend, inbox or email service is configured. The additional contact numbers shown on the business card are listed separately.
- Galleries display supplied media as design inspiration, not as independently verified completed projects. Business-card pictures, two social-media screenshots, and one identical image duplicate are excluded from the public gallery. The 19 supplied videos have been encoded to H.264 MP4 for broader browser compatibility. Some original client media is low resolution and may contain watermarks or social UI; it has not been artificially upscaled. Confirm rights for public use of third-party design references and clips.
- The bungalow is an original illustrative design. Gallery photographs illustrate finishes. An interactive photo viewer is available without WebGL. Motion follows reduced-motion preferences. Ambient video is muted.
- Production build and structural asset checks completed. A live browser executable was unavailable in the build environment; browser/device visual QA should be completed before publication.

No analytics, customer tracking, database, or fabricated testimonials are included.
