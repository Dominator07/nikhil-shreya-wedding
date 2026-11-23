import type { Metadata } from "next";
import { ArrowUpRight, Leaf, MapPin, Waves, UtensilsCrossed } from "lucide-react";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "The Resort | Nikhil & Shreya" };

const facilities = [
  { icon: Leaf, name: "Nature & outdoors", copy: "Nature trails, birdwatching, cycling and guided experiences in a landscape shaped around nature." },
  { icon: Waves, name: "Slow down", copy: "The resort lists wellness experiences at Earth Spa and water activities among its guest experiences." },
  { icon: UtensilsCrossed, name: "Food & drink", copy: "The Deck is the resort’s restaurant; the Windmill Café offers coffee and light bites." },
];

export default function ResortPage() {
  return <div className="page-wrap inner-page resort-page">
    <PageHeading kicker="Our home for the festivities" title={<>A celebration<br/><em>among the hills.</em></>} subtitle="Grape County Eco Resort & Villas · Anjaneri, Nashik"/>
    <div className="resort-banner"><div className="resort-stamp">NASHIK<br/><b>19°59′ N</b></div><div className="resort-banner-copy"><p className="eyebrow">A little nature, a lot of togetherness</p><h2>Meet us at<br/><em>Grape County.</em></h2><a href="https://grapecounty.in/" target="_blank" rel="noreferrer">Explore the resort <ArrowUpRight size={15}/></a></div><div className="resort-sun"/></div>
    <div className="resort-columns"><div className="venue-list"><p className="eyebrow">Where we’ll gather</p><h2>Our celebration<br/><em>spaces.</em></h2>
      {["Forest Tent Lawn · Haldi", "Amphitheatre · Sangeet", "Turf Lawn · Wedding ceremony, lunch & reception", "The Deck (Copper Leaf Restaurant) · Party night"].map((place, index) => <div className="venue-row" key={place}><span>0{index + 1}</span><p>{place}</p><MapPin size={14}/></div>)}
    </div><div className="facility-list"><p className="eyebrow">For your time between events</p><h2>Make yourself<br/><em>at home.</em></h2>{facilities.map(({icon: Icon, name, copy}) => <article className="facility" key={name}><Icon size={19}/><div><h3>{name}</h3><p>{copy}</p></div></article>)}</div></div>
    <div className="resort-source">Details may change; please confirm availability and access directly with the resort. <a href="https://grapecounty.in/Weddings/" target="_blank" rel="noreferrer">Official wedding venues <ArrowUpRight size={13}/></a></div>
  </div>;
}
