import Link from "next/link";

import { Counter } from "@/components/common/Counter";
import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowRightIcon, CheckBoldIcon, ShieldCheckIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";

const SOLSUN_STATS = [
  { target: 4, suffix: "", label: "Tilt Angles (15° / 19° / 21° / 25°)" },
  { target: 86, suffix: " µm+", label: "Min. Hot-Dip Zinc Coating" },
  { target: 25, suffix: "+ Yrs", label: "Outdoor Corrosion Protection" },
];

const SOLSUN_FEATURES = [
  {
    title: "Multi-Angle Tilt Flexibility",
    text: "Single engineered structure supports 15°, 19°, 21°, and 25° panel angles across Indian solar zones.",
  },
  {
    title: "86+ Micron Zinc Protection",
    text: "Metallurgically bonded hot-dip galvanizing resists coastal salt air, monsoon humidity, and UV exposure.",
  },
  {
    title: "Rapid 10-Minute Assembly",
    text: "Pre-punched modular sections allow two technicians to adjust and tilt arrays quickly on site.",
  },
  {
    title: "Zero-Maintenance Service Life",
    text: "High-tensile galvanized GI pipes, channels, and base plates built for rooftop and ground-mount arrays.",
  },
];

/** Deep Navy flagship SolSun Solar Solutions section preserving the 3-piece collage + 2x2 grid. */
export function SolSunSection() {
  return (
    <section className="solsun-section navy-grid-bg" id="solsun">
      <div className="container why-grid">
        <div className="solsun-left-col">
          <Reveal variant="up" className="solsun-brand-banner chamfer-both-sm">
            <div className="solsun-brand-logo-wrap">
              <Img
                src="/assets/parco/solsun-logo.png"
                alt="SolSun by PARCO — Hot-Dip Galvanized Solar Mounting Structures"
                className="solsun-brand-logo"
                sizes="(max-width: 640px) 220px, 240px"
              />
            </div>
            <div className="solsun-brand-meta">
              <span className="solsun-brand-tag">Flagship Product Line</span>
              <p className="solsun-brand-sub">
                4-Angle Adjustable PV Mounting &bull; 86+ &micro;m Zinc Protection
              </p>
            </div>
          </Reveal>

          <Reveal variant="scale" className="why-collage">
            <div className="why-left-stack">
              <div className="why-stats-card chamfer-tl-md">
                {SOLSUN_STATS.map((stat) => (
                  <div className="why-stat-item" key={stat.label}>
                    <div className="why-stat-num">
                      <Counter target={stat.target} />
                      {stat.suffix && (
                        <span className="stat-accent">{stat.suffix}</span>
                      )}
                    </div>
                    <div className="why-stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="why-photo-overlap chamfer-bl-frame">
                <div
                  className="why-photo-overlap-inner chamfer-bl-md"
                  style={{ backgroundColor: "#FFFFFF", padding: "12px" }}
                >
                  <Img
                    src="/assets/parco/solsun-preview.png"
                    alt="SolSun multi-angle galvanized solar mounting structure"
                    sizes={SIZES.collageTile}
                    style={{ objectFit: "contain" }}
                  />
                </div>
              </div>
            </div>

            <div className="why-photo-tall chamfer-both-lg solsun-photo-zoom">
              <Img
                src="/assets/parco/solar-energy.jpg"
                alt="Engineers inspecting SolSun galvanized solar mounting structures"
                sizes={SIZES.collageTile}
              />
              <div className="solsun-photo-overlay" aria-hidden="true" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={120} className="why-content">
          <Eyebrow light>
            SolSun Solar Solutions
          </Eyebrow>
          <h2 className="section-heading section-heading-on-dark">
            SOLAR STRUCTURES.
            <br />
            <span className="heading-accent">ENGINEERED FOR INDIA.</span>
          </h2>
          <p className="body-copy">
            Discover reliable and corrosion-resistant solar mounting solutions
            designed to support modern solar installations.{" "}
            <strong>SolSun</strong> by PARCO Engineers combines heavy-duty
            hot-dip galvanizing with fast, multi-angle field adjustability.
          </p>

          <div className="why-features-grid">
            {SOLSUN_FEATURES.map((feature, index) => (
              <article className="why-feature-card chamfer-both-sm" key={feature.title}>
                <div className="why-feature-icon" aria-hidden="true">
                  {index % 2 === 0 ? (
                    <ShieldCheckIcon width={22} height={22} />
                  ) : (
                    <CheckBoldIcon width={20} height={20} />
                  )}
                </div>
                <h3 className="why-feature-title">{feature.title}</h3>
                <p className="why-feature-text">{feature.text}</p>
              </article>
            ))}
          </div>

          <div style={{ marginTop: "8px" }}>
            <Link href={ROUTES.contact} className="btn btn-primary btn-body">
              Enquire for SolSun
              <ArrowRightIcon width={15} height={15} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
