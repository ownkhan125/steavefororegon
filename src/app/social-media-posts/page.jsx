import SocialHero from "@/sections/social/social-hero";
import SocialGallery from "@/sections/social/social-gallery";
import AboutCta from "@/sections/about/about-cta";
import { brand } from "@/lib/content";

export const metadata = {
  title: `Social media posts · ${brand.name}`,
  description:
    "A curated press-kit library of feed and story creatives from the Steave for Oregon campaign — every cover, every quote slide, every event poster.",
};

export default function SocialMediaPostsPage() {
  return (
    <>
      <SocialHero />
      <SocialGallery />
      <AboutCta />
    </>
  );
}
