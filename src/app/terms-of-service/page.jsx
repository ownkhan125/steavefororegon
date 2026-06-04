import { termsOfService, brand } from "@/lib/content";
import LegalPage from "@/sections/legal/legal-page";

export const metadata = {
  title: `Terms of Service · ${brand.name}`,
  description: "The terms that govern your use of this campaign website.",
};

export default function TermsOfServicePage() {
  return <LegalPage data={termsOfService} />;
}
