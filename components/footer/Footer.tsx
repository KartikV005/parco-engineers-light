import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import {
  ArrowRightIcon,
  FacebookBrandIcon,
  InstagramBrandIcon,
  LinkedInBrandIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  YouTubeBrandIcon,
} from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { SITE } from "@/lib/content";
import { ROUTES } from "@/lib/navigation";

interface FooterProps {
  learnMoreHref?: string;
  testimonialsHref?: string;
  solutionsHref?: string;
  faqHref?: string;
  blogHref?: string;
}

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: SITE.socials.linkedin, Icon: LinkedInBrandIcon },
  { label: "Instagram", href: SITE.socials.instagram, Icon: InstagramBrandIcon },
  { label: "Facebook", href: SITE.socials.facebook, Icon: FacebookBrandIcon },
  { label: "YouTube", href: SITE.socials.youtube, Icon: YouTubeBrandIcon },
];

export function Footer({
  learnMoreHref = ROUTES.about,
}: FooterProps) {
  return (
    <footer className="site-footer charcoal-grid-bg" id="footer">
      <div className="container">
        {/* Top CTA Banner Row */}
        <Reveal className="footer-cta-row">
          <h2 className="footer-cta-heading">
            Engineered Galvanized Steel
            <br />
            For India&apos;s Infrastructure
          </h2>
          <div className="footer-cta-buttons">
            <Link href={ROUTES.contact} className="btn btn-primary btn-footer">
              Request a Quote
              <ArrowRightIcon width={16} height={16} aria-hidden="true" />
            </Link>
            <Link href={learnMoreHref} className="btn-outline-chamfer btn-footer">
              <svg
                className="btn-outline-svg"
                viewBox="0 0 180 46"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <polygon points="10,0.75 179.25,0.75 179.25,35.5 169.5,45.25 0.75,45.25 0.75,10" />
              </svg>
              <span>Learn More</span>
            </Link>
          </div>
        </Reveal>

        <hr className="footer-divider" />

        {/* Main 5-Column Footer */}
        <div className="footer-columns">
          {/* Col 1: Brand Logo + Intro + Follow Us On */}
          <div className="footer-brand-col">
            <Link
              href={ROUTES.home}
              className="brand-logo footer-logo"
              aria-label="PARCO Engineers Home"
            >
              <Img src={SITE.logoLight} alt={SITE.logoAlt} width={199} height={46} />
            </Link>

            <p className="footer-brand-desc">
              Established in 1999, PARCO Engineers (Mumbai) Pvt. Ltd. manufactures
              and supplies hot-dip galvanized steel products, SolSun solar
              structures, and engineered infrastructure materials.
            </p>

            <div className="footer-follow-block">
              <h3 className="footer-col-title">Follow Us On</h3>
              <div className="footer-social-row">
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    key={label}
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links (single-line labels) */}
          <div className="footer-nav-col footer-nav-col--nowrap">
            <h3 className="footer-col-title">Quick Links</h3>
            <ul className="footer-links">
              <li>
                <Link href={ROUTES.home}>Home</Link>
              </li>
              <li>
                <Link href={ROUTES.about}>About Us</Link>
              </li>
              <li>
                <Link href={ROUTES.applicationRange}>Application Range</Link>
              </li>
              <li>
                <Link href={ROUTES.projects}>Projects</Link>
              </li>
              <li>
                <Link href={ROUTES.blogs}>Blogs</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Products */}
          <div className="footer-nav-col footer-nav-col--compact">
            <h3 className="footer-col-title">Products</h3>
            <ul className="footer-links">
              <li>
                <Link href={ROUTES.galvanizedProducts}>
                  Galvanized
                  <br />
                  Product
                </Link>
              </li>
              <li>
                <Link href={ROUTES.structures}>
                  Structures &amp;
                  <br />
                  Channels
                </Link>
              </li>
              <li>
                <Link href={ROUTES.cableTraySystem}>
                  Cable Tray
                  <br />
                  Systems
                </Link>
              </li>
              <li>
                <Link href={ROUTES.gratings}>
                  Industrial
                  <br />
                  Gratings
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.siteBarricade}
                  className="footer-link-inline"
                >
                  SITEGUARD <span className="badge-new">Modular</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Applications */}
          <div className="footer-nav-col footer-nav-col--compact">
            <h3 className="footer-col-title">Applications</h3>
            <ul className="footer-links">
              <li>
                <Link href={ROUTES.dataCenterSolutions}>
                  Data Center
                  <br />
                  Solutions
                </Link>
              </li>
              <li>
                <Link href={ROUTES.warehouseSolutions}>
                  Warehouse
                  <br />
                  Solutions
                </Link>
              </li>
              <li>
                <Link href={ROUTES.solarStructures}>
                  Solar
                  <br />
                  Structures
                </Link>
              </li>
              <li>
                <Link href={ROUTES.galvanizedFencing}>
                  Fencing
                  <br />
                  Systems
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Contact Us */}
          <div className="footer-contact-col">
            <h3 className="footer-col-title">Contact Us</h3>

            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <MapPinIcon width={16} height={16} />
                </span>
                <div className="footer-contact-body">
                  <div className="footer-meta-label">Head Office</div>
                  <p className="footer-meta-value">
                    <strong>{SITE.name}</strong>
                    <br />
                    401, Skyline Epitome, Near Jolly Gymkhana, Vidyavihar West,
                    Mumbai &ndash; 400086, Maharashtra, India.
                  </p>
                </div>
              </div>

              <div className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <MapPinIcon width={16} height={16} />
                </span>
                <div className="footer-contact-body">
                  <div className="footer-meta-label">
                    Manufacturing Unit &amp; Stockyard
                  </div>
                  <p className="footer-meta-value">
                    Plot No. 1474, Road No. 16/2, Steel Market, Kalamboli, Navi
                    Mumbai &ndash; 410218, Maharashtra, India.
                  </p>
                </div>
              </div>

              <div className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <MapPinIcon width={16} height={16} />
                </span>
                <div className="footer-contact-body">
                  <div className="footer-meta-label">Galvanizing Unit</div>
                  <p className="footer-meta-value">
                    <strong>Sigma Galvanizing Pvt. Ltd.</strong>
                    <br />
                    C-532, TTC MIDC Industrial Area, Navi Mumbai &ndash; 400705,
                    Maharashtra, India.
                  </p>
                </div>
              </div>

              <div className="footer-contact-item footer-contact-item--inline">
                <span className="footer-contact-icon" aria-hidden="true">
                  <PhoneIcon width={16} height={16} />
                </span>
                <div className="footer-contact-body">
                  <p className="footer-meta-value">
                    <a href={SITE.phoneHref}>{SITE.phone}</a>
                    <span className="footer-contact-sep"> / </span>
                    <a href={SITE.phoneSecondaryHref}>{SITE.phoneSecondary}</a>
                  </p>
                </div>
              </div>

              <div className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <MailIcon width={16} height={16} />
                </span>
                <div className="footer-contact-body">
                  <p className="footer-meta-value footer-contact-emails">
                    <a href={SITE.emailHref}>{SITE.email}</a>
                    <a href={SITE.emailSalesHref}>{SITE.emailSales}</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} PARCO Engineers (Mumbai) Pvt. Ltd. All
            Rights Reserved.
          </p>
          <p>
            Designed & Developed by{" "}
            <a
              href="https://bdminfotech.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Bdm Infotech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
