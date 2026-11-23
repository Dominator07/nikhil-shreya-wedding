"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function RsvpForm() {
  const [status, setStatus] = useState<{ kind: "success" | "error" | "setup"; message: string } | null>(null);
  const [sending, setSending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setStatus({ kind: "setup", message: "The RSVP book is being set up. Please check back soon." });
      return;
    }
    const attending = fields.get("attending") === "yes";
    const contactName = String(fields.get("contact_name") ?? "").trim();
    const partyNames = String(fields.get("guest_names") ?? "").split("\n").map((name) => name.trim()).filter(Boolean);
    const guestNames = attending ? [...new Set([contactName, ...partyNames])] : [];
    if (guestNames.some((name) => name.length < 2 || name.length > 120) || guestNames.length > 10) {
      setStatus({ kind: "error", message: "Please enter up to 10 guest names, each between 2 and 120 characters." });
      return;
    }
    setSending(true);
    setStatus(null);
    const { error } = await supabase.from("rsvps").insert({
      contact_name: contactName,
      whatsapp_number: String(fields.get("whatsapp_number") ?? "").trim(),
      attending,
      guest_names: guestNames,
    });
    setSending(false);
    if (error) {
      setStatus({ kind: "error", message: "We couldn’t save that just now. Please try again in a moment." });
      return;
    }
    form.reset();
    setStatus({ kind: "success", message: "Your reply is in our wedding book. Thank you!" });
  }

  return <form className="rsvp-form" onSubmit={submit}>
    <label className="field"><span>Your name</span><input name="contact_name" autoComplete="name" required minLength={2} maxLength={120} placeholder="As it appears on your invitation"/></label>
    <label className="field"><span>WhatsApp number</span><input name="whatsapp_number" type="tel" inputMode="tel" autoComplete="tel" required minLength={8} maxLength={24} pattern="\+?[0-9][0-9 ()-]{6,20}[0-9]" placeholder="+91 98765 43210" title="Include your country code so we can reach you on WhatsApp"/></label>
    <fieldset className="attendance-field"><legend>Will you be joining us?</legend><div className="attendance-options"><label><input type="radio" name="attending" value="yes" defaultChecked/><span>Joyfully accepts</span></label><label><input type="radio" name="attending" value="no"/><span>Regretfully declines</span></label></div></fieldset>
    <label className="field"><span>Others attending with you <small>(one per line)</small></span><textarea name="guest_names" rows={3} maxLength={1000} placeholder="Your name is included from above"/></label>
    <button className="submit-rsvp" type="submit" disabled={sending}>{sending ? <>Saving your reply <LoaderCircle className="spin" size={16}/></> : <>Send our reply <ArrowRight size={16}/></>}</button>
    {status && <p className={`form-status ${status.kind}`} role="status">{status.kind === "success" && <Check size={16}/>} {status.message}</p>}
    <p className="privacy-note">We’ll use your WhatsApp number to share wedding updates with you.</p>
  </form>;
}
