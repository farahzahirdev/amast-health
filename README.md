# Amast Health Spravato landing page

Paid-ad landing page for Spravato® (esketamine) with talk therapy, San Francisco Bay Area.

- `src/content/copy.ts`: page copy and FAQs.
- `src/lib/constants.ts`: phone, form ID, booking link, address. Change the phone here and every Call CTA follows.

## Before launch

- Replace `PHONE` and `PHONE_HREF` with the Twilio tracking number. They currently hold the clinic's main line.

## CTAs

- Primary: Find out if you Qualify (form)
- Primary: Call
- Secondary: Book a free consultation call (Osmind)

## Develop

```bash
npm install
npm run dev
npm run build
```
