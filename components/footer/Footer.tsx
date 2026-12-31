import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import {
  ArrowRightIcon,
  FacebookBrandIcon,
  InstagramBrandIcon,
  LinkedInBrandIcon,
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
  testimonialsHref = `${ROUTES.home}#testimonials`,
  solutionsHref = `${ROUTES.capabilities}#capabilities-list`,
  faqHref = `${ROUTES.contact}#faq`,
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

        {/* Main Footer Columns */}
        <div className="footer-columns">
          <div className="footer-brand-col">
            <Link
              href={ROUTES.home}
              className="brand-logo footer-logo"
              aria-label="PARCO Engineers Home"
            >
              <Img src={SITE.logoLight} alt={SITE.logoAlt} width={199} height={46} />
            </Link>

            <div className="footer-meta-group">
              <div className="footer-meta-label">Head Office:</div>
              <p className="footer-meta-value">{SITE.headOffice}</p>
            </div>

            <div className="footer-meta-group">
              <div className="footer-meta-label">Plant &amp; Stockyard:</div>
              <p className="footer-meta-value">{SITE.plantAddress}</p>
            </div>
            <div className="footer-meta-group">
              <div className="footer-meta-label">Galvanizing &amp; Unit:</div>
              <p className="footer-meta-value">{SITE.galvanizingUnit}</p>
            </div>

            <div className="footer-meta-group">
              <div className="footer-meta-label">Contact:</div>
              <p className="footer-meta-value">
                <a href={SITE.phoneHref}>{SITE.phone}</a> /{" "}
                <a href={SITE.phoneSecondaryHref}>{SITE.phoneSecondary}</a>
                <br />
                <a href={SITE.emailHref}>{SITE.email}</a> &middot;{" "}
                <a href={SITE.emailSalesHref}>{SITE.emailSales}</a>
              </p>
            </div>
          </div>

          <div className="footer-nav-col">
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

          <div className="footer-nav-col">
            <h3 className="footer-col-title">Products</h3>
            <ul className="footer-links">
              <li>
                <Link href={ROUTES.galvanizedProducts}>Galvanized Product</Link>
              </li>
              <li>
                <Link href={ROUTES.structures}>Structures &amp; Channels</Link>
              </li>
              <li>
                <Link href={ROUTES.cableTraySystem}>Cable Tray Systems</Link>
              </li>
              <li>
                <Link href={ROUTES.gratings}>Industrial Gratings</Link>
              </li>
              <li>
                <Link href={ROUTES.siteBarricade}>
                  SITEGUARD <span className="badge-new">Modular</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-nav-col">
            <h3 className="footer-col-title">Applications</h3>
            <ul className="footer-links">
              <li>
                <Link href={ROUTES.dataCenterSolutions}>Data Center Solutions</Link>
              </li>
              <li>
                <Link href={ROUTES.warehouseSolutions}>Warehouse Solutions</Link>
              </li>
              <li>
                <Link href={ROUTES.solarStructures}>Solar Structures</Link>
              </li>
              <li>
                <Link href={ROUTES.galvanizedFencing}>Fencing Systems</Link>
              </li>
            </ul>
          </div>

          <div className="footer-nav-col">
            <h3 className="footer-col-title">Support</h3>
            <ul className="footer-links">
              <li>
                <Link href={ROUTES.contact}>Contact Us</Link>
              </li>
              <li>
                <Link href={`${ROUTES.contact}#contact-form`}>
                  Request A Quote
                </Link>
              </li>
              <li>
                <Link href={testimonialsHref}>Client Reviews</Link>
              </li>
              <li>
                <Link href={faqHref}>FAQs</Link>
              </li>
            </ul>
          </div>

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
