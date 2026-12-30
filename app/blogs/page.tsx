import type { Metadata } from "next";

import { Reveal } from "@/components/common/Reveal";
import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { BlogListingView } from "@/components/sections/inner/BlogListingView";
import { PageHero } from "@/components/sections/PageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";

export const metadata: Metadata = {
  title: "Blogs & Technical Insights",
  description:
    "Read PARCO Engineers' published technical articles on hot-dip galvanizing, infrastructure corrosion protection, GI earthing, solar mounting, and warehouse safety.",
};

export default function BlogsPage() {
  return (
    <VideoModalProvider>
      <Header />

      <main>
        <PageHero
          title="Blogs & Technical Insights"
          subtitle="Published engineering insights on hot-dip galvanization standards, coastal corrosion protection, earthing, solar mounting structures, and industrial safety."
        />

        <section className="inner-section inner-section--alt">
          <div className="container">
            <Reveal className="section-header-center">
              <Eyebrow centered>Knowledge Hub</Eyebrow>
              <h2 className="section-heading">Engineering Articles &amp; Guides</h2>
              <p className="section-subtitle">
                Practical resources from PARCO Engineers on selecting ASTM A123 and
                BS EN ISO 1461 galvanized steel across infrastructure and industry.
              </p>
            </Reveal>

            <BlogListingView />
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </VideoModalProvider>
  );
}
