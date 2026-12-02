"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { Lang, WEDDING } from "@/data/wedding";

interface RsvpSectionProps {
  lang: Lang;
}

const RSVP_STORAGE_KEY = "suchi-pavan-rsvp-v1";

export default function RsvpSection({ lang }: RsvpSectionProps) {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState("2");
  const [events, setEvents] = useState<string[]>([
    "Evening Reception & Dinner",
    "Sumuhurtham (Sat 3:44 AM)",
  ]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => {
      try {
        const saved = localStorage.getItem(RSVP_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed?.name) {
            setName(parsed.name);
            setAttending(parsed.attending === "no" ? "no" : "yes");
            setGuests(parsed.guests || "2");
            setSubmitted(true);
          }
        }
      } catch {
        // ignore storage errors
      }
    }, 0);
    return () => clearTimeout(id);
  }, []);

  const eventOptions = [
    {
      id: "Morning Haldi & Temple",
      en: "Morning (Haldi & Temple)",
      te: "ఉదయం (హల్దీ & ఆలయ దర్శనం)",
    },
    {
      id: "Evening Reception & Dinner",
      en: "Evening (Alaka, Dinner & Reception)",
      te: "సాయంత్రం (అలక, విందు & రిసెప్షన్)",
    },
    {
      id: "Sumuhurtham (Sat 3:44 AM)",
      en: "Night (Sumuhurtham · Sat 3:44 AM)",
      te: "రాత్రి (సుముహూర్తం · శని 3:44 AM)",
    },
  ];

  const toggleEvent = (id: string) => {
    setEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      localStorage.setItem(
        RSVP_STORAGE_KEY,
        JSON.stringify({ name: name.trim(), attending, guests, events })
      );
    } catch {
      // ignore
    }
    setSubmitted(true);
  };

  const buildWhatsAppUrl = () => {
    const guestName = name.trim() || "Guest";
    const statusText =
      attending === "yes"
        ? `Joyfully attending with ${guests} guest(s). Events: ${
            events.length ? events.join(", ") : "All celebrations"
          }.`
        : "Regretfully unable to attend, sending warm blessings to Suchita & Pavan!";
    const message = encodeURIComponent(
      `Namaste! Wedding RSVP for Suchita & Pavan Kalyan (18–19 Dec 2026):\nName: ${guestName}\nResponse: ${statusText}`
    );
    return `https://wa.me/${WEDDING.contacts[0].whatsappDigits}?text=${message}`;
  };

  return (
    <div className="temple-card mx-auto max-w-2xl rounded-2xl px-6 py-10 sm:px-10 sm:py-12">
      <header className="text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-[#e2c885]">
          {lang === "en" ? "RSVP · Your Reply" : "మీ హాజరు · ప్రతిస్పందన"}
        </p>
        <h2 className="mt-2 text-3xl font-light text-[#fff9ec] sm:text-4xl">
          {lang === "en" ? "Will you attend?" : "మీరు విచ్చేస్తున్నారా?"}
        </h2>
        <p className="mt-2 text-sm text-[#faf3e3]/85">
          {lang === "en"
            ? "Let the Talasu family know so we can welcome you warmly at Hari Convention Hall."
            : "హరి కన్వెన్షన్స్‌లో మిమ్మల్ని సాదరంగా ఆహ్వానించేందుకు దయచేసి మీ హాజరును తెలియజేయండి."}
        </p>
      </header>

      {submitted ? (
        <div className="mt-8 rounded-xl border border-[#e2c885]/50 bg-[#070d1f]/75 p-6 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[#e2c885]" aria-hidden="true" />
          <p className="mt-3 text-xl text-[#fff9ec]">
            {lang === "en"
              ? `Thank you, ${name}!`
              : `ధన్యవాదాలు, ${name}!`}
          </p>
          <p className="mt-1 text-sm text-[#faf3e3]/85">
            {attending === "yes"
              ? lang === "en"
                ? `We look forward to celebrating with you (${guests} guest${guests === "1" ? "" : "s"}).`
                : `మీ రాక కోసం ఎదురుచూస్తున్నాము (${guests} అతిథులు).`
              : lang === "en"
                ? "Thank you for your warm wishes and blessings."
                : "మీ శుభాశీస్సులకు హృదయపూర్వక ధన్యవాదాలు."}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#e2c885] bg-[#e2c885]/20 px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-[#fff9ec] transition hover:bg-[#e2c885] hover:text-[#070d1f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {lang === "en" ? "Send on WhatsApp ↗" : "వాట్సాప్‌లో పంపండి ↗"}
            </a>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="min-h-[44px] rounded-full border border-[#e2c885]/40 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#f5e2a8] hover:border-[#e2c885] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
            >
              {lang === "en" ? "Edit response" : "మార్చండి"}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSave} className="mt-8 space-y-5 text-left">
          <div>
            <label
              htmlFor="rsvp-name"
              className="block text-xs uppercase tracking-[0.18em] text-[#e2c885]"
            >
              {lang === "en" ? "Your Name *" : "మీ పేరు *"}
            </label>
            <input
              id="rsvp-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={
                lang === "en" ? "e.g. Srinivas Rao & Family" : "ఉదా. శ్రీనివాసరావు కుటుంబం"
              }
              className="mt-2 min-h-[44px] w-full rounded-xl border border-[#e2c885]/40 bg-[#070d1f]/80 px-4 py-2.5 text-base text-[#fff9ec] placeholder:text-[#faf3e3]/45 focus:border-[#f5e2a8] focus:outline-none focus:ring-2 focus:ring-[#f5e2a8]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setAttending("yes")}
              aria-pressed={attending === "yes"}
              className={`min-h-[44px] rounded-xl border px-4 py-3 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8] ${
                attending === "yes"
                  ? "border-[#e2c885] bg-[#e2c885]/20 text-[#fff9ec]"
                  : "border-[#e2c885]/30 bg-[#070d1f]/60 text-[#faf3e3]/80 hover:border-[#e2c885]/60"
              }`}
            >
              {lang === "en" ? "✓ Joyfully Attending" : "✓ తప్పకుండా వస్తున్నాము"}
            </button>
            <button
              type="button"
              onClick={() => setAttending("no")}
              aria-pressed={attending === "no"}
              className={`min-h-[44px] rounded-xl border px-4 py-3 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8] ${
                attending === "no"
                  ? "border-[#e2c885] bg-[#e2c885]/20 text-[#fff9ec]"
                  : "border-[#e2c885]/30 bg-[#070d1f]/60 text-[#faf3e3]/80 hover:border-[#e2c885]/60"
              }`}
            >
              {lang === "en" ? "Sending Blessings from Afar" : "దూరం నుండే ఆశీస్సులు"}
            </button>
          </div>

          {attending === "yes" && (
            <>
              <div>
                <label
                  htmlFor="rsvp-guests"
                  className="block text-xs uppercase tracking-[0.18em] text-[#e2c885]"
                >
                  {lang === "en" ? "Number of Guests" : "అతిథుల సంఖ్య"}
                </label>
                <select
                  id="rsvp-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="mt-2 min-h-[44px] w-full rounded-xl border border-[#e2c885]/40 bg-[#070d1f]/90 px-4 py-2.5 text-base text-[#fff9ec] focus:border-[#f5e2a8] focus:outline-none focus:ring-2 focus:ring-[#f5e2a8]"
                >
                  {["1", "2", "3", "4", "5", "6+"].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset>
                <legend className="text-xs uppercase tracking-[0.18em] text-[#e2c885]">
                  {lang === "en" ? "Events You Plan to Join" : "మీరు హాజరయ్యే వేడుకలు"}
                </legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {eventOptions.map((ev) => {
                    const checked = events.includes(ev.id);
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => toggleEvent(ev.id)}
                        aria-pressed={checked}
                        className={`min-h-[44px] rounded-full border px-4 py-2 text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8] ${
                          checked
                            ? "border-[#e2c885] bg-[#e2c885]/20 text-[#fff9ec]"
                            : "border-[#e2c885]/30 bg-[#070d1f]/60 text-[#faf3e3]/80 hover:border-[#e2c885]/60"
                        }`}
                      >
                        {lang === "en" ? ev.en : ev.te}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="submit"
              className="min-h-[44px] rounded-full border border-[#e2c885] bg-[#e2c885] px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#070d1f] transition hover:bg-[#f5e2a8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fff9ec]"
            >
              {lang === "en" ? "Confirm Attendance" : "హాజరు నమోదు చేయండి"}
            </button>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#e2c885]/55 px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-[#f5e2a8] transition hover:border-[#e2c885] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {lang === "en" ? "RSVP via WhatsApp ↗" : "వాట్సాప్ ద్వారా తెలపండి ↗"}
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
