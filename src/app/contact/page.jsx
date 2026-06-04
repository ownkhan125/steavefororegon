import { contactPage, brand } from "@/lib/content";
import ContactHero from "@/sections/contact/contact-hero";
import ContactFormSection from "@/sections/contact/contact-form-section";
import ContactFaq from "@/sections/contact/contact-faq";

export const metadata = {
  title: `Contact · ${brand.name}`,
  description:
    "Press, volunteers, questions, and ideas — we answer every message. Reach the campaign by form, email, phone, or post.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero data={contactPage.hero} channels={contactPage.channels} />
      <ContactFormSection data={contactPage.form} />
      <ContactFaq data={contactPage.faq} />
    </>
  );
}
