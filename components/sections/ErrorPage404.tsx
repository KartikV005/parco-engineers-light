import Link from "next/link";

import { ArrowLeftIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";

export function ErrorPage404() {
  return (
    <main className="error-404-page dot-grid-bg">
      <div className="container error-404-grid">
        <div className="error-404-media chamfer-both-lg">
          <Img
            src="/assets/parco/about-facility.jpg"
            alt="PARCO Engineers Kalamboli manufacturing plant"
            sizes={SIZES.half}
            priority
          />
        </div>

        <div className="error-404-content">
          <div className="error-404-eyebrow">Error 404</div>
          <h1 className="error-404-heading">
            Page Not
            <br />
            Found
          </h1>
          <p className="error-404-text">
            The page you are looking for may have moved or no longer exists. Return to
            the PARCO Engineers homepage to explore our galvanized steel products and
            services.
          </p>
          <div>
            <Link href={ROUTES.home} className="btn btn-primary btn-error-home">
              <ArrowLeftIcon width={16} height={16} aria-hidden="true" />
              Back To Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
