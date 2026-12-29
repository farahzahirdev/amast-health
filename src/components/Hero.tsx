import Image from "next/image";
import { CallButton, QualifyButton } from "@/components/CTAButtons";
import { CheckIcon } from "@/components/Icons";
import { PAGE } from "@/content/copy";
import photo from "../../public/images/hero.jpg";

export default function Hero() {
  const { kicker, heading, lead, proof } = PAGE.hero;
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="hero-media" aria-hidden="true">
        <Image src={photo} alt="" fill priority quality={90} sizes="(max-width: 760px) 170vw, 100vw" />
      </div>
      <div className="wrap hero-inner">
        <p className="hero-kicker">{kicker}</p>
        <h1 id="hero-heading">{heading}</h1>
        <p className="hero-lead">{lead}</p>
        <ul className="hero-proof">
          {proof.map((item) => (
            <li key={item}>
              <CheckIcon />
              {item}
            </li>
          ))}
        </ul>
        <div className="cta-row">
          <QualifyButton />
          <CallButton variant="light" />
        </div>
      </div>
    </section>
  );
}
