# Bihar Sacred Trails — frontend only

Next.js 14 · Tailwind CSS · Framer Motion · glassmorphic design. **No server, no database.**
Bookings go to **Google Sheets** (+ WhatsApp). Images are stored on **Cloudinary**.

```bash
npm install
npm run dev        # http://localhost:3000
```
Copy `.env.local.example` to `.env.local` and fill it in (restart `npm run dev` after every change).

## 1. Google Sheets (booking data)
1. Create a Google Sheet. Extensions -> Apps Script -> paste `google-sheets-setup/Code.gs`.
2. Deploy -> New deployment -> Web app -> Execute as **Me**, access **Anyone** -> copy the `/exec` URL.
3. Put it in `.env.local` as `NEXT_PUBLIC_SHEETS_URL`. Every booking/enquiry becomes a row in the `Bookings` tab.
Note: anyone who finds the URL can add rows (it is in the browser bundle). Rows are length-limited and formula-safe.

## 2. Cloudinary (image storage)
Never put your API **secret** in this project — a frontend can't keep it private. Only the cloud name is needed.
1. `.env.local`: `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=<your cloud name>` (Dashboard).
2. Tourist-spot hover images: upload to Cloudinary with public ID `bihar-tour/sites/<site-id>`
   (mahabodhi, buddha80, thai, bhutan, sujata, dungeshwari, vishnupad, barabar, rajgir, nalanda, xuanzang, pawapuri).
   Missing ones fall back to `public/sites/<id>.jpg`, then the bundled `.svg`.
3. Upload from the site (`/upload`): Settings -> Upload -> Upload presets -> Add preset:
   Signing mode **Unsigned**, **Use filename or externally defined Public ID = ON**, Unique filename OFF, Overwrite OFF,
   Folder empty, Allowed formats jpg,png,webp,avif. Then set `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=<preset name>` and
   `NEXT_PUBLIC_UPLOAD_PASSCODE=<any passcode>`. Open `/upload`, enter the passcode, upload.
   The passcode is only a light gate (it is visible in the bundle); an unsigned preset is public by design,
   so disable the preset when you are not uploading.
4. Gallery photos uploaded at `/upload` are tagged `bihar-gallery` and listed automatically if
   Settings -> Security -> "Resource list" is **not** restricted. Otherwise list them in `CLOUDINARY.gallery` (`lib/data.js`).
5. To replace a spot image, delete it in the Media Library first (unsigned uploads cannot overwrite).

## Customise
`lib/data.js` — business name/phone/WhatsApp, sites + distances, vehicles, rooms, slides, testimonials (sample text), rates.


---
## v2 additions

### Pages
Home · **Rooms** (`/rooms`, new nav link; the rooms block was removed from the home page) · Gallery · About Us · Contact Us.

### SEO (what is built in)
Per-page titles/descriptions/canonical URLs, Open Graph + Twitter cards (auto-generated share image), `sitemap.xml`, `robots.txt`
(blocks `/upload`), JSON-LD (TravelAgency, ItemList of attractions, Hotel + rooms, FAQ), one `<h1>` per page, alt text on every image,
skip-to-content link, `en-IN` language, fast fonts. `/upload` is `noindex`.
**Before launch:** deploy on your real domain (Vercel/Netlify + HTTPS) and set `NEXT_PUBLIC_SITE_URL`; edit phone/email/address in
`lib/data.js`; add the site to Google Search Console (token -> `NEXT_PUBLIC_GOOGLE_VERIFICATION`) and submit `/sitemap.xml`;
create a Google Business Profile; use real photos; collect real reviews. No site can be guaranteed the #1 spot - rankings also depend on
content quality, backlinks, reviews and local listings.

### Images
Slots (see `lib/data.js`): `hero-mahabodhi hero-rajgir hero-nalanda hero-buddha hero-pawapuri about-1 about-2 rooms-hero room-dd room-dt room-st`.
Put `<slot>.jpg` in `public/images/` (or upload to Cloudinary as `bihar-tour/images/<slot>`). Tourist-spot hover photos: `public/sites/<site-id>.jpg`
or Cloudinary `bihar-tour/sites/<site-id>`. Built-in illustrated `.svg` placeholders show until then.

### Google Sheets
`google-sheets-setup/Code.gs`: bookings -> tab **Bookings**, enquiries -> tab **Enquiries**, optional e-mail alert (`OWNER_EMAIL`).

### Trip planner
Map pins now zoom in on hover/click/focus (the old pulse animation was removed).
