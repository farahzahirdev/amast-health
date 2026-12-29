import Image from "next/image";
import { QualifyButton } from "@/components/CTAButtons";
import { PAGE } from "@/content/copy";
import aetna from "../../public/images/insurers/aetna.png";
import anthem from "../../public/images/insurers/anthem.png";
import blueShield from "../../public/images/insurers/blue-shield.png";
import cigna from "../../public/images/insurers/cigna.png";
import optum from "../../public/images/insurers/optum.png";
import united from "../../public/images/insurers/united.png";

/** Medicare and TRICARE are set as text: government marks shouldn't be used in ads. */
const carriers = [
  { name: "Medicare" },
  { name: "Aetna", logo: aetna },
  { name: "Anthem Blue Cross", logo: anthem },
  { name: "Blue Shield of California", logo: blueShield, tall: true },
  { name: "Cigna", logo: cigna, tall: true },
  { name: "Optum", logo: optum },
  { name: "UnitedHealthcare", logo: united },
  { name: "TRICARE" },
];

export default function Insurance() {
  const { heading, lead, cta } = PAGE.insurance;
  return (
    <section id="insurance" className="section insurance" aria-labelledby="insurance-heading">
      <div className="wrap insurance-grid">
        <div>
          <h2 id="insurance-heading">{heading}</h2>
          <p className="lead">{lead}</p>
          <QualifyButton label={cta} />
        </div>
        <ul className="carriers" aria-label="In-network carriers">
          {carriers.map(({ name, logo, tall }) => (
            <li key={name}>
              {logo ? <Image src={logo} alt={name} sizes="160px" className={tall ? "is-tall" : undefined} /> : <span>{name}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
