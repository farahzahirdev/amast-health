import Image from "next/image";
import { CallButton, QualifyButton } from "@/components/CTAButtons";
import { PAGE } from "@/content/copy";
import photo from "../../public/images/bay-area.jpg";

export default function Who() {
  const { heading, lead, items, note } = PAGE.who;
  return (
    <section className="section who" aria-labelledby="who-heading">
      <div className="wrap who-grid">
        <div>
          <h2 id="who-heading">{heading}</h2>
          <p className="lead">{lead}</p>
          <ul className="who-list">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>{note}</p>
          <div className="cta-row">
            <QualifyButton />
            <CallButton />
          </div>
        </div>
        <div className="who-photo">
          <Image src={photo} alt="" fill sizes="(max-width: 1100px) 1px, 440px" />
        </div>
      </div>
    </section>
  );
}
