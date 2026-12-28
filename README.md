# AXCENN website

Next.js (React).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The enquiry form sends to the live backend, so test enquiries are stored with the real ones.

To try the finished version, run `npm run build` and then `npm start`.

## Settings (`.env`)

| Variable | Notes |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Address of the backend. The default is https://axcenn-backend.onrender.com. Use http://localhost:3001 for one running on this computer. It is fixed when the website is built, so rebuild after changing it |

This value is visible to visitors. Never put secrets in this file.

## Change the text

- `lib/content.js`: services, process, mission, vision, core values, FAQs and contact email
- `lib/industries.js`: the four industry pages and the "Industries We Serve" photos
- `app/<page>/page.jsx`: everything else

If you change the form fields or rules, change both `lib/enquiry.js` and `backend/lib/enquiries.js`.

## Deploy on Vercel

1. Import the repository and set **Root Directory** to `frontend`.
2. Deploy. No settings are needed.
3. If the website's address is not axcenn-frontend.vercel.app or axcennconsulting.com (with or without `www`), add it to `SITE_ORIGINS` on the backend. Otherwise the enquiry form is refused.
