import { CallButton } from "@/components/CTAButtons";
import LeadForm from "@/components/LeadForm";
import { PAGE } from "@/content/copy";
import { ADDRESS, BOOKING_URL, FORM_SECTION_ID, MAP_URL } from "@/lib/constants";

export default function FinalCta() {
  const { heading, lead, referral } = PAGE.final;
  return (
    <section id={FORM_SECTION_ID} className="final" aria-labelledby="final-heading">
      <div className="wrap final-grid">
        <div className="final-side">
          <div className="final-copy">
            <h2 id="final-heading">{heading}</h2>
            <p className="lead">{lead}</p>
            <CallButton variant="light" />
            <p>
              Prefer to pick a time?{" "}
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book a free consultation call
              </a>
            </p>
          </div>
          <div className="final-contact">
            <address>
              <a href={MAP_URL} target="_blank" rel="noopener noreferrer">
                {ADDRESS[0]}
                <br />
                {ADDRESS[1]}
              </a>
            </address>
            <p>{referral}</p>
          </div>
        </div>
        <div className="form-card">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
