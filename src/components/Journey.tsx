import { QualifyButton } from "@/components/CTAButtons";
import { PAGE } from "@/content/copy";

type Point = readonly [number, number];

/** The logo's line, redrawn so its swings settle as the ten weeks go on. */
const ACROSS: Point[] = [[12, 150], [150, 20], [300, 158], [450, 48], [600, 140], [750, 74], [900, 118], [1050, 92], [1188, 98]];
const DOWN: Point[] = [[24, 8], [44, 60], [6, 150], [42, 250], [10, 350], [36, 450], [16, 550], [30, 650], [23, 730], [23, 792]];
const PEAKS = [1, 3, 5, 7];

const across = ACROSS.map(([x, y], i) => {
  if (i === 0) return `M${x} ${y}`;
  const [px, py] = ACROSS[i - 1];
  const mid = (px + x) / 2;
  return `C${mid} ${py} ${mid} ${y} ${x} ${y}`;
}).join(" ");

const down = DOWN.map(([x, y], i) => {
  if (i === 0) return `M${x} ${y}`;
  const [px, py] = DOWN[i - 1];
  const mid = (py + y) / 2;
  return `C${px} ${mid} ${x} ${mid} ${x} ${y}`;
}).join(" ");

const stops = (
  <>
    <stop offset="0" stopColor="#ae0fff" />
    <stop offset="0.45" stopColor="#d4579f" />
    <stop offset="1" stopColor="#fb8a2e" />
  </>
);

export default function Journey() {
  const { heading, lead, phases } = PAGE.journey;
  return (
    <section id="journey" className="section journey" aria-labelledby="journey-heading">
      <div className="wrap">
        <div className="journey-head">
          <h2 id="journey-heading">{heading}</h2>
          <p className="lead">{lead}</p>
        </div>
        <div className="journey-track">
          <svg className="line-across" viewBox="0 0 1200 178" aria-hidden="true">
            <defs>
              <linearGradient id="line-x" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1200" y2="0">
                {stops}
              </linearGradient>
            </defs>
            <path d={across} stroke="url(#line-x)" />
            {PEAKS.map((i) => (
              <circle key={i} cx={ACROSS[i][0]} cy={ACROSS[i][1]} r="5" />
            ))}
          </svg>
          <svg className="line-down" viewBox="0 0 48 800" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="line-y" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="800">
                {stops}
              </linearGradient>
            </defs>
            <path d={down} stroke="url(#line-y)" />
          </svg>
          <ol className="phases">
            {phases.map((phase) => (
              <li key={phase.title}>
                <p className="phase-when">{phase.when}</p>
                <h3>{phase.title}</h3>
                <p>{phase.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="journey-cta">
          <QualifyButton />
        </div>
      </div>
    </section>
  );
}
