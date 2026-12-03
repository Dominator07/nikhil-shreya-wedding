import type { Metadata } from "next";
import { CalendarDays, Clock3, MapPin } from "lucide-react";
import { CountdownAndUpdates } from "@/components/countdown-and-updates";
import { PageHeading } from "@/components/page-heading";
import { ResortMap } from "@/components/resort-map";

export const metadata: Metadata = { title: "Events Schedule | Nikhil & Shreya" };

const events = [
  { day: "Tuesday · 2 February", time: "11:00 am", name: "Haldi", venue: "Forest Tent Lawn", note: "A sunlit morning of turmeric, flowers and family blessings." },
  { day: "Tuesday · 2 February", time: "6:30 pm", name: "Sangeet", venue: "Amphitheatre", note: "An evening of music, dancing and a little shimmer." },
  { day: "Wednesday · 3 February", time: "8:00 am", name: "Wedding ceremony, lunch & reception", venue: "Turf Lawn", note: "Join us beneath the mandap for the ceremony, followed by wedding lunch and reception on the lawn. Mangalashtak muhurat: 12:15 pm." },
  { day: "Wednesday · 3 February", time: "7:30 pm", name: "Party night", venue: "The Deck · Copper Leaf Restaurant", note: "One more night together. Save some energy for the dance floor." },
];

export default function EventsPage() {
  return <div className="page-wrap inner-page">
    <PageHeading kicker="The moments we’ll remember" title={<>The celebrations<br/><em>at a glance.</em></>} subtitle="Two days together at Grape County. We’ll add more details as they’re confirmed."/>
    <CountdownAndUpdates />
    <div className="schedule-intro"><span>✳</span><p>All times are local to Nashik, India · 2—3 February 2027</p><span>✳</span></div>
    <div className="timeline">
      {events.map((event, index) => <article className="schedule-card" key={event.name}>
        <div className="schedule-number">0{index + 1}</div>
        <div className="schedule-main"><p className="event-date">{event.day}</p><h2>{event.name}</h2><p className="event-note">{event.note}</p></div>
        <div className="schedule-details"><span><Clock3 size={17}/>{event.time}</span><span><MapPin size={17}/>{event.venue}</span></div>
      </article>)}
    </div>
    <div className="schedule-foot"><CalendarDays size={17}/><span>We’ll keep this schedule updated as plans take shape.</span></div>
    <ResortMap />
  </div>;
}
