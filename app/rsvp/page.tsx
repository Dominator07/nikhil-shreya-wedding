import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { RsvpForm } from "@/components/rsvp-form";

export const metadata: Metadata = { title: "RSVP | Nikhil & Shreya" };

export default function RsvpPage() {
  return <div className="page-wrap inner-page rsvp-page">
    <PageHeading kicker="It wouldn’t be the same without you" title={<>Will you join<br/><em>our celebration?</em></>} subtitle="Kindly reply for yourself and everyone in your party. We’ll share a response deadline soon."/>
    <p className="rsvp-guidance">Please reply in whichever way is easiest for your family. If someone has already included you in a family RSVP, you’re still welcome to reply individually—there’s no need to worry about a duplicate. We’ll match replies as we organise the guest list.</p>
    <div className="rsvp-layout"><div className="rsvp-aside"><span className="rsvp-aside-mark">✳</span><p>2—3 February 2027</p><h2>Grape County<br/><em>Nashik, India</em></h2><span className="rsvp-aside-line"/><p className="rsvp-aside-note">We can’t wait to celebrate with you.</p></div><RsvpForm/></div>
  </div>;
}
