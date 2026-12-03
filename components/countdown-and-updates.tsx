"use client";

import { useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const FIRST_EVENT_START = new Date("2027-02-02T11:00:00+05:30").getTime();
const timeParts = [
  ["days", "Days"],
  ["hours", "Hours"],
  ["minutes", "Minutes"],
  ["seconds", "Seconds"],
] as const;

type LiveUpdate = { id: string; message: string; created_at: string };

function getCountdown(now: number) {
  const totalSeconds = Math.max(0, Math.floor((FIRST_EVENT_START - now) / 1000));
  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
  };
}

function LiveUpdates() {
  const [updates, setUpdates] = useState<LiveUpdate[]>([]);
  const [connection, setConnection] = useState<"loading" | "ready" | "setup" | "error">("loading");

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setConnection("setup");
      return;
    }

    let active = true;
    const loadUpdates = async () => {
      const { data, error } = await supabase
        .from("live_updates")
        .select("id, message, created_at")
        .order("created_at", { ascending: false })
        .limit(25);

      if (!active) return;
      if (error) {
        setConnection("error");
        return;
      }
      setUpdates((data ?? []) as LiveUpdate[]);
      setConnection("ready");
    };

    void loadUpdates();
    const channel = supabase
      .channel("wedding-live-updates")
      .on("postgres_changes", { event: "*", schema: "public", table: "live_updates" }, () => void loadUpdates())
      .subscribe();

    return () => {
      active = false;
      void supabase.removeChannel(channel);
    };
  }, []);

  return <section className="updates-panel" aria-live="polite" aria-labelledby="updates-title">
    <div className="updates-heading"><span className="updates-live-dot"/><p className="eyebrow">Our celebration, as it unfolds</p><h2 id="updates-title">A note from us.</h2></div>
    {connection === "loading" && <p className="updates-empty">Checking for the latest update…</p>}
    {connection === "setup" && <p className="updates-empty">Live updates will appear here once the wedding update feed is connected.</p>}
    {connection === "error" && <p className="updates-empty">We couldn’t load updates just now. Please refresh this page in a little while.</p>}
    {connection === "ready" && updates.length === 0 && <p className="updates-empty"><strong>No delays expected.</strong><span> We’ll post any timeline changes here during the celebrations.</span></p>}
    {updates.length > 0 && <ol className="updates-list">{updates.map((update) => <li className="update-item" key={update.id}>
      <time dateTime={update.created_at}>{new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(new Date(update.created_at))} IST</time>
      <p>{update.message}</p>
    </li>)}</ol>}
    <p className="updates-foot">This page refreshes new notes automatically while it stays open.</p>
  </section>;
}

export function CountdownAndUpdates() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hasStarted = now !== null && now >= FIRST_EVENT_START;

  const countdown = now === null ? null : getCountdown(now);
  return <div className="event-live-stack">
    <section className="countdown-panel" aria-label="Countdown to the Haldi ceremony">
      <div className="countdown-copy"><p className="eyebrow">Our first celebration</p><h2>{hasStarted ? "The festivities are underway" : "Haldi is almost here."}</h2><p>{hasStarted ? "Welcome to Grape County. We’re so glad you’re here." : "We can’t wait to welcome you to Grape County."}</p></div>
      {!hasStarted && <div className="countdown-clock" role="timer" aria-live="off">
        {timeParts.map(([key, label]) => <div className="countdown-unit" key={key}><strong>{countdown ? String(countdown[key]).padStart(2, "0") : "— —"}</strong><span>{label}</span></div>)}
      </div>}
      <p className="countdown-target">Haldi · Tuesday, 2 February · 11:00 am · Forest Tent Lawn · IST</p>
    </section>
    <LiveUpdates />
  </div>;
}
