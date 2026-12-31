import {
  BreadcrumbBanner,
  type BreadcrumbBannerProps,
} from "@/components/common/BreadcrumbBanner";

export type PageHeroProps = BreadcrumbBannerProps;

/** Interior page banner delegating directly to the reusable BreadcrumbBanner component. */
export function PageHero(props: PageHeroProps) {
  return <BreadcrumbBanner {...props} />;
}
