import { events, eventsPage, brand } from "@/lib/content";
import EventsHero from "@/sections/events/events-hero";
import EventsList from "@/sections/events/events-list";
import EventsCta from "@/sections/events/events-cta";

export const metadata = {
  title: `Events · ${brand.name}`,
  description:
    "Town halls, listening tours, and small-group meetups with Steave Anderson across every county in Oregon.",
};

export default function EventsPage() {
  return (
    <>
      <EventsHero data={eventsPage.hero} />
      <EventsList events={events} />
      <EventsCta data={eventsPage.cta} />
    </>
  );
}
