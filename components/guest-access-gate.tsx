"use client";

import { FormEvent, ReactNode, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { CHAT_NAME_KEY, readVerifiedGuest, VERIFIED_GUEST_KEY, type VerifiedGuest } from "@/lib/guest-session";

const RELATIONSHIP_KEY = "nikhil-shreya-chat-relationship";
const TEAM_KEY = "nikhil-shreya-chat-team";

export function GuestAccessGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdminPage = pathname?.startsWith("/admin");
  const [guest, setGuest] = useState<VerifiedGuest | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [checking, setChecking] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [failed, setFailed] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (isAdminPage) {
      setChecking(false);
      return;
    }
    const savedGuest = readVerifiedGuest();
    if (!savedGuest) {
      setChecking(false);
      return;
    }
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setStatus("Invitation lookup is temporarily unavailable. Please try again shortly.");
      setChecking(false);
      return;
    }
    let active = true;
    void supabase.rpc("lookup_wedding_guest", {
      p_first_name: savedGuest.first_name,
      p_last_name: savedGuest.last_name,
    }).then(({ data, error }) => {
      if (!active) return;
      const match = !error && Array.isArray(data) ? data[0] as VerifiedGuest | undefined : undefined;
      if (match) {
        setGuest(match);
        window.localStorage.setItem(VERIFIED_GUEST_KEY, JSON.stringify(match));
        window.localStorage.setItem(CHAT_NAME_KEY, match.display_name);
      } else {
        window.localStorage.removeItem(VERIFIED_GUEST_KEY);
        window.localStorage.removeItem(CHAT_NAME_KEY);
        setStatus(error ? "Invitation lookup is temporarily unavailable. Please try again shortly." : "");
      }
      setChecking(false);
    });
    return () => { active = false; };
  }, [isAdminPage]);

  async function checkInvitation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const first = firstName.trim().replace(/\s+/g, " ");
    const last = lastName.trim().replace(/\s+/g, " ");
    if (!first || !last) {
      setFailed(true);
      return;
    }
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setStatus("Invitation lookup is not connected yet. Please try again later.");
      return;
    }
    setSubmitting(true);
    setFailed(false);
    setStatus("");
    const { data, error } = await supabase.rpc("lookup_wedding_guest", {
      p_first_name: first,
      p_last_name: last,
    });
    setSubmitting(false);
    const match = !error && Array.isArray(data) ? data[0] as VerifiedGuest | undefined : undefined;
    if (!match) {
      setFailed(true);
      if (error) setStatus("We couldn’t check the guest list just now. Please try again.");
      return;
    }
    window.localStorage.setItem(VERIFIED_GUEST_KEY, JSON.stringify(match));
    window.localStorage.setItem(CHAT_NAME_KEY, match.display_name);
    window.localStorage.removeItem(RELATIONSHIP_KEY);
    window.localStorage.removeItem(TEAM_KEY);
    setGuest(match);
  }

  function switchGuest() {
    window.localStorage.removeItem(VERIFIED_GUEST_KEY);
    window.localStorage.removeItem(CHAT_NAME_KEY);
    window.localStorage.removeItem(RELATIONSHIP_KEY);
    window.localStorage.removeItem(TEAM_KEY);
    setGuest(null);
    setFirstName("");
    setLastName("");
    setFailed(false);
    setStatus("");
  }

  if (isAdminPage) return <>{children}</>;
  if (checking) return <main className="guest-gate-loading" role="status"><LoaderCircle className="spin" size={22}/> Checking your invitation…</main>;
  if (!guest) return <main className="guest-gate-wrap">
    <section className="guest-gate-card" aria-labelledby="guest-gate-title">
      <p className="eyebrow">Nikhil & Shreya · Nashik</p>
      <div className="guest-gate-animation" aria-hidden="true"><span className="gate-orbit gate-orbit-one"/><span className="gate-orbit gate-orbit-two"/><span className="gate-flower">✿</span><span className="gate-spark gate-spark-one">✧</span><span className="gate-spark gate-spark-two">✦</span></div>
      <p className="guest-gate-welcome">You’re in the right place</p>
      <h1 id="guest-gate-title">Your invitation<br/><em>awaits.</em></h1>
      <p className="guest-gate-intro">Enter your first and last name as it appears on your invitation.</p>
      <form className="guest-gate-form" onSubmit={checkInvitation}>
        <label>First name<input value={firstName} onChange={(event) => setFirstName(event.target.value)} autoComplete="given-name" required maxLength={80} /></label>
        <label>Last name<input value={lastName} onChange={(event) => setLastName(event.target.value)} autoComplete="family-name" required maxLength={80} /></label>
        <button type="submit" disabled={submitting}>{submitting ? <>Checking <LoaderCircle className="spin" size={17}/></> : <>Find my invitation <ArrowRight size={16}/></>}</button>
      </form>
      {failed && <div className="guest-lookup-error" role="alert"><p>Failed to look up guest. Please try again.</p><strong>Find My Invitation</strong><span>Can't find your name? Reach out to us and we'll help you out.</span></div>}
      {status && <p className="guest-gate-status" role="status">{status}</p>}
      <p className="guest-gate-footnote">If your invitation includes a middle name, leave it out here.</p>
    </section>
  </main>;

  return <>
    <div className="guest-session-strip"><span>Invitation verified for <strong>{guest.display_name}</strong></span><button type="button" onClick={switchGuest}>Switch guest</button></div>
    {children}
  </>;
}
