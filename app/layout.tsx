import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { WeddingFilm } from "@/components/wedding-film";
import { GuestAccessGate } from "@/components/guest-access-gate";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nikhil & Shreya | A Celebration in Nashik",
  description: "Join Nikhil and Shreya for two days of love, laughter and celebration in Nashik, India — 2–3 February 2027.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><GuestAccessGate><div className="site-shell"><SiteHeader/><main>{children}</main><WeddingFilm/><footer className="site-footer"><span>Nikhil <i>&</i> Shreya</span><small>With love, in Nashik · 2—3 February 2027</small><span className="footer-flower">✳</span></footer></div></GuestAccessGate></body></html>;
}
