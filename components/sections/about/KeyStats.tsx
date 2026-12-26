import type { ReactNode } from "react";

import { Counter } from "@/components/common/Counter";
import { Reveal } from "@/components/common/Reveal";

interface KeyStat {
  headline: string;
  description: string;
  value: ReactNode;
}

const KEY_STATS: KeyStat[] = [
  {
    headline: "Industry Experience.",
    description: "Decades of proven expertise in galvanized steel and infrastructure supply.",
    value: (
      <>
        <Counter target={25} />
        <span className="stat-accent">+ YRS</span>
      </>
    ),
  },
  {
    headline: "Product SKUs.",
    description: "Angles, channels, cable trays, gratings, earthing, handrails, and SolSun.",
    value: (
      <>
        <Counter target={350} />
        <span className="stat-accent">+</span>
      </>
    ),
  },
  {
    headline: "Monthly Capacity.",
    description: "Consistent manufacturing throughput supporting large EPC schedules.",
    value: (
      <>
        <Counter target={1500} format="comma" />{" "}
        <span className="stat-accent">MT</span>
      </>
    ),
  },
  {
    headline: "Established.",
    description: "Serving India's infrastructure, energy, and industrial growth from Mumbai.",
    value: <Counter target={1999} />,
  },
];

export function KeyStats() {
  return (
    <section className="key-stats-section" aria-label="Company Statistics">
      <div className="container">
        <Reveal className="key-stats-grid">
          {KEY_STATS.map((stat) => (
            <article className="key-stat-cell" key={stat.headline}>
              <p className="key-stat-desc">
                <strong>{stat.headline}</strong> {stat.description}
              </p>
              <div className="key-stat-value">{stat.value}</div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
