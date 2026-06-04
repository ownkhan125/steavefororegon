import { privacyPolicy, brand } from "@/lib/content";
import LegalPage from "@/sections/legal/legal-page";

export const metadata = {
  title: `Privacy Policy · ${brand.name}`,
  description:
    "How the campaign collects, uses, and protects information shared with us.",
};

export default function PrivacyPolicyPage() {
  return <LegalPage data={privacyPolicy} />;
}
