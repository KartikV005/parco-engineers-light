import {
  GlobeOutlineIcon,
  IBeamIcon,
  ShieldCheckIcon,
} from "@/components/ui/icons";

const HERO_FEATURES = [
  {
    Icon: ShieldCheckIcon,
    title: "Hot-Dip Galvanizing",
    text: "Heavy-duty zinc protection engineered for 25+ years of corrosion resistance.",
  },
  {
    Icon: GlobeOutlineIcon,
    title: "ISO & Global Standards",
    text: "Aligned with ISO 9001, 14001, 45001, ASTM A123, and BS EN ISO 1461.",
  },
  {
    Icon: IBeamIcon,
    title: "Trusted Steel Solutions",
    text: "Precision. Strength. Reliability.",
  },
];

export function HeroFeatureBanner() {
  return (
    <section
      className="hero-features-section"
      aria-label="Core Engineering Standards"
    >
      <div className="container">
        <div className="hero-highlights-bar">
          {HERO_FEATURES.map(({ Icon, title, text }) => (
            <article className="hero-highlight-item" key={title}>
              <div className="hero-highlight-icon" aria-hidden="true">
                <Icon width={38} height={38} />
              </div>
              <div className="hero-highlight-copy">
                <h2 className="hero-highlight-title">{title}</h2>
                <p className="hero-highlight-text">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
