import { aboutPage, brand } from "@/lib/content";
import AboutHero from "@/sections/about/about-hero";
import AboutBlocks from "@/sections/about/about-blocks";
import AboutAwards from "@/sections/about/about-awards";
import AboutTimeline from "@/sections/about/about-timeline";
import AboutCta from "@/sections/about/about-cta";

export const metadata = {
  title: `About ${brand.candidate} · ${brand.name}`,
  description:
    "Five generations on Oregon soil. Twelve years in the classroom. Two decades signing the front of a paycheck. Meet the candidate Oregonians have been waiting for.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero data={aboutPage.hero} />
      <AboutBlocks blocks={aboutPage.blocks} />
      <AboutAwards data={aboutPage.awards} />
      <AboutTimeline data={aboutPage.timeline} />
      <AboutCta />
    </>
  );
}
