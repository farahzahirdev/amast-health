import Image from "next/image";
import { PAGE } from "@/content/copy";
import buchanan from "../../public/images/jack-buchanan.jpg";
import dinh from "../../public/images/michael-dinh.jpg";

const portraits = [dinh, buchanan];

export default function Why() {
  const { heading, doctors, pillars } = PAGE.why;
  return (
    <section className="section why" aria-labelledby="why-heading">
      <div className="wrap why-grid">
        <div>
          <h2 id="why-heading">{heading}</h2>
          <dl className="pillars">
            {pillars.map((pillar) => (
              <div key={pillar.title}>
                <dt>{pillar.title}</dt>
                <dd>{pillar.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="doctors">
          {doctors.map((doctor, i) => (
            <figure key={doctor.name}>
              <div className="doctor-photo">
                <Image src={portraits[i]} alt={doctor.name} fill sizes="(max-width: 1100px) 46vw, 300px" />
              </div>
              <figcaption>
                <strong>{doctor.name}</strong>
                <span>{doctor.training}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
