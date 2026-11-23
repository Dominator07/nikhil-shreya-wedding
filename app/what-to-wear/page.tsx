import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = { title: "What to Wear | Nikhil & Shreya" };

const looks = [
  {
    number: "01", event: "Haldi", context: "A bright, outdoor celebration",
    copy: "A sunny palette of turmeric, marigold and soft butter yellow. Light, festive Indian silhouettes are lovely for the lawn.",
    colors: ["#d69b21", "#edc24b", "#f2d875", "#f5e8b8"],
    outfits: ["Yellow kurta with ivory trousers", "Embroidered yellow sherwani", "Yellow lehenga", "Yellow embroidered suit"],
  },
  {
    number: "02", event: "Sangeet", context: "An evening of music and sparkle",
    copy: "Champagne, dusty rose, wine, forest green and deep blue set the mood. Embroidery and a little shimmer are welcome.",
    colors: ["#d8c9b6", "#b77c83", "#6e2438", "#30483d", "#183848"],
    outfits: ["Black embroidered sherwani", "Burgundy embroidered lehenga", "Forest green kurta set", "Champagne embellished saree"],
  },
  {
    number: "03", event: "Wedding", context: "Traditional Maharashtrian attire",
    copy: "A joyful traditional dress code with room for regional detail and rich colour. Choose something comfortable for the ceremony and lawn.",
    colors: ["#eee2c7", "#819078", "#b82f58", "#e77f25", "#243b56"],
    outfits: ["Ivory sherwani with sage stole", "Rani pink traditional saree", "Marigold embroidered lehenga", "Navy embroidered sherwani"],
  },
  {
    number: "04", event: "Family dinner", context: "7:30 pm · The Deck",
    copy: "A relaxed, polished look for dinner together. Soft neutrals, blush and deep blue make a lovely evening palette.",
    colors: ["#dfd0b5", "#c89891", "#283b58", "#102437"],
    outfits: ["Cream tailored suit", "Dusty rose evening gown", "Midnight blue draped gown", "Navy shirt with tailored trousers"],
  },
];

export default function WhatToWearPage() {
  return <div className="page-wrap inner-page attire-page lookbook-page">
    <div className="lookbook-header"><div><p className="lookbook-kicker">What to wear</p><h1>Indian wedding outfit inspirations for our guests</h1></div><p className="lookbook-meta">Nikhil & Shreya<br/>February 2027 · Nashik</p></div>
    <p className="lookbook-intro">A few ideas for each celebration. These are here to inspire you—please wear what feels comfortable and like you.</p>
    <div className="lookbook-sections">
      {looks.map((look) => <article className="lookbook-row" key={look.number}>
        <div className="lookbook-details">
          <div className="lookbook-event"><span>{look.number}</span><div><p>{look.context}</p><h2>{look.event}</h2></div></div>
          <div className="lookbook-swatches" aria-label={`Suggested colors for ${look.event}`}>{look.colors.map((color) => <i style={{ backgroundColor: color }} key={color}/>)}</div>
          <p className="lookbook-copy">{look.copy}</p>
        </div>
        <div className="outfit-grid">
          {look.outfits.map((outfit, index) => <figure className="outfit-card" key={outfit}>
            <div className="outfit-photo"><Image src={`/images/${["haldi", "sangeet", "wedding", "dinner"][Number(look.number) - 1]}-look-${index + 1}.webp`} alt={`${look.event} inspiration: ${outfit}`} fill sizes="(max-width: 650px) 44vw, (max-width: 1000px) 22vw, 17vw" /></div>
            <figcaption>{outfit}</figcaption>
          </figure>)}
        </div>
      </article>)}
    </div>
    <p className="lookbook-footer">Outdoor celebrations call for comfortable footwear and a light layer after sunset. <a href="/events">See the schedule <ArrowUpRight size={16}/></a></p>
  </div>;
}
