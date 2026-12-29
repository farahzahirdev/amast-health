/** Campaign details and section ids. Page copy lives in src/content/copy.ts. */

/**
 * Number behind every Call CTA.
 * TODO: this is the clinic's main line from the brief. Replace both values
 * with the Twilio tracking number before launch.
 */
export const PHONE = "415-484-0444";
export const PHONE_HREF = "tel:+14154840444";

export const SITE_URL = "https://www.amasthealth.com";
export const ADDRESS = ["595 Buckingham Way, Suite 510", "San Francisco, CA 94132"] as const;
export const MAP_URL = "https://maps.app.goo.gl/49bMb3q6jWSiDdQf7";

/** Osmind scheduler: the "Book a free consultation call" link on amasthealth.com. */
export const BOOKING_URL =
  "https://care.osmind.org/appointments/embed_appt?dietitian_id=13503578&provider_ids=%5B13503526,13503578%5D&appt_type_ids=%5B514461%5D&org_level=true";

export const FORM_SECTION_ID = "qualify";

export const FORM = {
  id: "e9ydrv94ZfzHJbjhjzmb",
  name: "Spravato: New Web Inquiry + Params",
  height: "undefined",
  iframeId: "inline-e9ydrv94ZfzHJbjhjzmb",
} as const;
