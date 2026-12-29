import Image from "next/image";
import { PAGE } from "@/content/copy";
import photo from "../../public/images/talk-therapy.jpg";

export default function Spravato() {
  const { heading, body, facts } = PAGE.spravato;
  return (
    <section id="spravato" className="section spravato" aria-labelledby="spravato-heading">
      <div className="wrap spravato-grid">
        <div className="spravato-photo">
          <Image src={photo} alt="Two people talking at a table beside a bright window" fill sizes="(max-width: 1100px) 100vw, 50vw" />
        </div>
        <div>
          <h2 id="spravato-heading">{heading}</h2>
          <p className="lead">{body}</p>
          <dl className="facts">
            {facts.map((fact) => (
              <div key={fact.term}>
                <dt>{fact.term}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
