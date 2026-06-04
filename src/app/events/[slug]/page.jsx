import { notFound } from "next/navigation";
import { events, getEventBySlug, getRelatedEvents, brand } from "@/lib/content";
import EventDetailHero from "@/sections/events/event-detail-hero";
import EventDetailBody from "@/sections/events/event-detail-body";
import EventShare from "@/sections/events/event-share";
import RelatedEvents from "@/sections/events/related-events";
import AboutCta from "@/sections/about/about-cta";

export async function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) {
    return { title: `Event not found · ${brand.name}` };
  }
  return {
    title: `${event.title} · ${brand.name}`,
    description: event.summary,
  };
}

export default async function EventDetailPage({ params }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();
  const related = getRelatedEvents(slug, 3);

  return (
    <>
      <EventDetailHero event={event} />
      <EventDetailBody event={event} />
      <EventShare event={event} />
      <RelatedEvents events={related} />
      <AboutCta />
    </>
  );
}
