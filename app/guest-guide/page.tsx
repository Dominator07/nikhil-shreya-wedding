import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock3, MapPin, Sun, Volume2 } from "lucide-react";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Guest Guide | Nikhil & Shreya" };

const notes = [
  {
    icon: Clock3,
    title: "All times are Nashik time",
    copy: "The schedule is shown in Indian Standard Time (IST). Check the event page for the latest timings.",
    link: "/events",
    linkText: "View the schedule",
  },
  {
    icon: Sun,
    title: "Pack for open-air celebrations",
    copy: "Bring sunglasses for the day, a light layer for the evening and comfortable shoes for the resort grounds.",
    link: "/nashik#packing-title",
    linkText: "More packing notes",
  },
  {
    icon: MapPin,
    title: "Find each celebration space",
    copy: "Use the interactive Grape County map to locate the lawns, amphitheatre and The Deck (Copper Leaf Restaurant).",
    link: "/events#resort-map-title",
    linkText: "Open the resort map",
  },
];

export default function GuestGuidePage() {
  return <div className="page-wrap inner-page guest-guide-page">
    <PageHeading kicker="A little note before we gather" title={<>Everything you need<br/><em>for our celebrations.</em></>} subtitle="A few useful notes for your time in Nashik. Find the schedule and latest timeline updates on the Events Schedule page." />
    <section className="guest-notes" aria-labelledby="guest-notes-title">
      <div className="guest-notes-heading"><p className="eyebrow">A few useful things</p><h2 id="guest-notes-title">Make yourself<br/><em>at home.</em></h2></div>
      <div className="guest-notes-grid">
        {notes.map(({ icon: Icon, title, copy, link, linkText }) => <article className="guest-note-card" key={title}>
          <Icon size={22} aria-hidden="true" />
          <h3>{title}</h3>
          <p>{copy}</p>
          <Link href={link}>{linkText}<ArrowRight size={15} aria-hidden="true" /></Link>
        </article>)}
      </div>
    </section>
    <p className="guest-guide-footnote"><Volume2 size={16} aria-hidden="true"/> If anything changes during the celebrations, the Events Schedule page will have the latest note.</p>
  </div>;
}
