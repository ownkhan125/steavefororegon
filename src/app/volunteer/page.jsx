import { volunteerPage, brand } from "@/lib/content";
import VolunteerHero from "@/sections/volunteer/volunteer-hero";
import VolunteerWays from "@/sections/volunteer/volunteer-ways";
import VolunteerFormSection from "@/sections/volunteer/volunteer-form-section";
import VolunteerDonate from "@/sections/volunteer/volunteer-donate";

export const metadata = {
  title: `Volunteer · ${brand.name}`,
  description:
    "Knock doors, host a porch, phone bank from your kitchen table. Pick a shift and the campaign will plug you in this week.",
};

export default function VolunteerPage() {
  return (
    <>
      <VolunteerHero data={volunteerPage.hero} />
      <VolunteerWays data={volunteerPage.ways} />
      <VolunteerFormSection data={volunteerPage.form} />
      <VolunteerDonate data={volunteerPage.donate} />
    </>
  );
}
