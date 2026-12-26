import { Reveal } from "@/components/common/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { SITE } from "@/lib/content";
import { SIZES } from "@/lib/image-sizes";

interface ContactCardLine {
  text: string;
  href?: string;
}

const CONTACT_CARDS: Array<{
  Icon: typeof PhoneIcon;
  label: string;
  lines: ContactCardLine[];
}> = [
    {
      Icon: PhoneIcon,
      label: "Sales & Support",
      lines: [
        { text: SITE.phone, href: SITE.phoneHref },
        { text: SITE.phoneSecondary, href: SITE.phoneSecondaryHref },
      ],
    },
    {
      Icon: MailIcon,
      label: "Official Email",
      lines: [
        { text: SITE.email, href: SITE.emailHref },
        { text: SITE.emailSales, href: SITE.emailSalesHref },
      ],
    },
    {
      Icon: MapPinIcon,
      label: "Head Office",
      lines: [{ text: SITE.headOfficeShort }],
    },
  ];

/** Contact & Enquiry section preserving the existing split form + 3-card layout. */
export function ContactSection() {
  return (
    <>
      <section className="contact-main-section navy-grid-bg" id="contact">
        <div className="container contact-main-grid">
          <div className="contact-left">
            <Reveal variant="left" className="contact-intro">
              <Eyebrow light>Contact &amp; Enquiry</Eyebrow>
              <h2 className="section-heading section-heading-light">
                LET&apos;S BUILD SOMETHING STRONGER.
              </h2>
              <p className="body-copy body-copy-light">
                Have a project requirement or looking for reliable galvanized steel
                solutions? Connect with our team.
              </p>
              <p className="body-copy body-copy-light">
                <strong>Head Office:</strong> {SITE.headOffice}
                <br />
                <strong>Manufacturing Unit:</strong> {SITE.plantAddress}
              </p>
            </Reveal>

            <Reveal delay={120} className="contact-photo chamfer-both-lg">
              <Img
                src="/assets/parco/infra-overview.webp"
                alt="PARCO Engineers structural steel fabrication team reviewing blueprints"
                sizes={SIZES.half}
              />
            </Reveal>
          </div>

          <Reveal delay={140} className="contact-form-card chamfer-both-lg">
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="contact-cards-section" aria-label="Contact Details">
        <div className="container">
          <div className="contact-cards-grid">
            {CONTACT_CARDS.map(({ Icon, label, lines }, index) => (
              <Reveal
                key={label}
                delay={index * 90}
                className="contact-info-card chamfer-both-sm"
              >
                <div className="contact-icon-badge chamfer-both-xs">
                  <Icon />
                </div>
                <div className="contact-info-body">
                  <div className="contact-card-label">{label}</div>
                  <div className="contact-card-value">
                    {lines.map((line) =>
                      line.href ? (
                        <a href={line.href} key={line.text}>
                          {line.text}
                        </a>
                      ) : (
                        <span key={line.text}>{line.text}</span>
                      ),
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
