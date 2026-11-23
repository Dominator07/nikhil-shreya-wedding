import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Compass, Grape, Landmark } from "lucide-react";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Local Recommendations | Nikhil & Shreya" };

const places = [
  { icon: Landmark, tag: "History & views", name: "Pandavleni Caves", text: "Ancient Buddhist rock-cut caves on Trirashmi Hill, just outside the city. A lovely outing for a clear morning.", link: "https://maharashtratourism.gov.in/cave/pandavleni/", action: "Maharashtra Tourism" },
  { icon: Compass, tag: "A sacred landmark", name: "Trimbakeshwar", text: "A revered Jyotirlinga temple in the town of Trimbak, about 28 km from Nashik city. Dress modestly and allow time for the visit.", link: "https://maharashtratourism.gov.in/temple/trimbakeshwar/", action: "Visitor information" },
  { icon: Grape, tag: "Wine country", name: "Sula Vineyards", text: "Vineyard views, tours and tastings are part of the Nashik experience. Check current entry and tour details before planning a visit.", link: "https://sulavineyards.com/visit-sula-vineyards.php", action: "Plan a Sula visit" },
];

export default function NashikPage() {
  return <div className="page-wrap inner-page nashik-page">
    <PageHeading kicker="If you have a little extra time" title={<>A few reasons<br/><em>to linger.</em></>} subtitle="Nashik has a lovely mix of vineyards, old landmarks and open landscapes. Here are three starting points."/>
    <div className="recommendation-grid">{places.map(({icon: Icon, ...place}, index) => <article className="recommendation" key={place.name}><div className="recommendation-number">0{index + 1}</div><Icon className="recommendation-icon" size={25}/><p className="eyebrow">{place.tag}</p><h2>{place.name}</h2><p>{place.text}</p><a href={place.link} target="_blank" rel="noreferrer">{place.action} <ArrowUpRight size={14}/></a></article>)}</div>
    <section className="packing-panel" aria-labelledby="packing-title"><div className="packing-visual"><Image src="/images/packing-inspiration.png" alt="Nashik resort landscape from the supplied packing inspiration image" fill sizes="(max-width: 650px) 92vw, 36vw" style={{ objectPosition: "50% 93%" }}/><span>THE NASHIK COUNTRYSIDE</span></div><div className="packing-copy"><p className="eyebrow">A small packing note</p><h2 id="packing-title">Days in the sun,<br/><em>evenings outdoors.</em></h2><p className="packing-range">15°—30°C <small>planning range shown in your invitation artwork</small></p><div className="packing-tip"><span>01</span><p><strong>For the day</strong>Pack sunglasses and light, breathable clothes for the open-air celebrations.</p></div><div className="packing-tip"><span>02</span><p><strong>After sunset</strong>Bring a light jacket or shawl. The evening can feel cooler outdoors.</p></div><div className="packing-tip"><span>03</span><p><strong>For the grounds</strong>Choose comfortable footwear for lawns and countryside paths—and clothes you can celebrate in.</p></div><p className="packing-footnote">The 15°—30°C range is an early planning estimate from the supplied artwork. Check the forecast closer to travel.</p></div></section>
    <div className="recommendation-note"><span>✳</span><p>Please check timings and travel arrangements before setting out. We’ll add wedding-weekend transport details here as soon as they’re confirmed.</p></div>
  </div>;
}
