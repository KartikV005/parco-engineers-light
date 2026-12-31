import type { Metadata } from "next";

import { BreadcrumbBanner } from "@/components/common/BreadcrumbBanner";
import { Reveal } from "@/components/common/Reveal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { ContactForm } from "@/components/sections/ContactForm";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { getBreadcrumbBanner } from "@/data/breadcrumb-config";
import { FAQS, SITE } from "@/lib/content";
import { SIZES } from "@/lib/image-sizes";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact PARCO Engineers (Mumbai) Pvt. Ltd. for hot-dip galvanized steel products, SolSun solar mounting structures, and project enquiries.",
};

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
      label: "Phone & Plant Desk",
      lines: [
        { text: SITE.phone, href: SITE.phoneHref },
        { text: SITE.phoneSecondary, href: SITE.phoneSecondaryHref },
        { text: `Plant: ${SITE.phonePlant}`, href: SITE.phonePlantHref },
      ],
    },
    {
      Icon: MailIcon,
      label: "Email",
      lines: [
        { text: SITE.email, href: SITE.emailHref },
        { text: SITE.emailSales, href: SITE.emailSalesHref },
      ],
    },
    {
      Icon: MapPinIcon,
      label: "Head Office",
      lines: [
        { text: SITE.headOfficeShort },
        {
          text: "Get Google Maps Directions",
          href: "https://maps.google.com/?q=401+Skyline+Epitome+Vidyavihar+West+Mumbai+400086",
        },
      ],
    },
  ];

const MAP_SRC =
  "https://maps.google.com/maps?q=401%20Skyline%20Epitome%20Kirol%20Road%20Vidyavihar%20West%20Mumbai%20400086&t=m&z=15&output=embed&iwloc=near";

export default function ContactUsPage() {
  return (
    <>
      <Header />

      <main>
        <BreadcrumbBanner
          section="contact"
          title={getBreadcrumbBanner("contact").title}
          subtitle={getBreadcrumbBanner("contact").subtitle}
          backgroundImage={getBreadcrumbBanner("contact").backgroundImage}
          breadcrumbs={[{ label: "Contact Us" }]}
        />

        {/* GET IN TOUCH + FORM (LIGHT ENGINEERING BAND) */}
        <section className="contact-main-section dot-grid-bg" id="contact-form">
          <div className="container contact-main-grid">
            <div className="contact-left">
              <Reveal variant="left" className="contact-intro">
                <Eyebrow>Get In Touch</Eyebrow>
                <h2 className="section-heading">
                  LET&apos;S BUILD SOMETHING STRONGER.
                </h2>
                <p className="body-copy">
                  Have a project requirement or looking for reliable galvanized steel
                  solutions? Connect with our team.
                </p>
                <div className="contact-address-box chamfer-tl-sm">
                  <p className="body-copy">
                    <strong>Head Office:</strong> {SITE.headOffice}
                  </p>
                  <p className="body-copy">
                    <strong>Manufacturing Unit &amp; Stockyard:</strong> {SITE.plantAddress}
                  </p>
                  <p className="body-copy">
                    <strong>Galvanizing Unit:</strong> {SITE.galvanizingUnit}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={120} className="contact-photo chamfer-both-lg">
                <Img
                  src="/assets/parco/about-facility.jpg"
                  alt="PARCO Engineers manufacturing unit and stockyard in Kalamboli"
                  sizes={SIZES.half}
                />
              </Reveal>
            </div>

            <Reveal delay={140} className="contact-form-card chamfer-both-lg">
              <ContactForm />
            </Reveal>
          </div>
        </section>

        {/* 3-COLUMN CONTACT INFO CARDS */}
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

        {/* GOOGLE MAP EMBED */}
        <section className="map-section" aria-label="PARCO Engineers Location Map">
          <div className="container">
            <Reveal className="map-frame">
              <iframe
                title="PARCO Engineers Corporate Office Location in Vidyavihar, Mumbai"
                src={MAP_SRC}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </Reveal>
          </div>
        </section>

        {/* GENERAL QUESTIONS FAQ */}
        <section className="faq-section" id="faq">
          <div className="container">
            <Reveal className="section-header-center">
              <Eyebrow centered>General Questions</Eyebrow>
              <h2 className="section-heading">Answers to Common Questions</h2>
              <p className="section-subtitle">
                Find clear answers about PARCO Engineers&apos; galvanized steel
                catalog, SolSun solar structures, and ISO-certified quality standards.
              </p>
            </Reveal>

            <FaqAccordion items={FAQS} />
          </div>
        </section>
      </main>

      <Footer faqHref="#faq" />
      <BackToTop />
    </>
  );
}
