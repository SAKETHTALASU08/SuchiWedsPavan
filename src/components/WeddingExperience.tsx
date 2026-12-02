"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Flame,
  MapPin,
  RotateCcw,
  Share2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import TempleCanvas from "@/components/TempleCanvas";
import AkshintaluBox from "@/components/AkshintaluBox";
import { CHAPTERS, Lang, WEDDING } from "@/data/wedding";

gsap.registerPlugin(ScrollTrigger);

function useCountdown(isoTarget: string) {
  const [remaining, setRemaining] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    passed: boolean;
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0, passed: false });

  useEffect(() => {
    const target = new Date(isoTarget).getTime();
    const update = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        setRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0, passed: true });
        return;
      }
      setRemaining({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
        passed: false,
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [isoTarget]);

  return remaining;
}

const GALLERY_PHOTOS = [
  {
    src: "/images/couple-3.jpg",
    title: { en: "Together in Tradition", te: "సాంప్రదాయ వేడుకలో" },
  },
  {
    src: "/images/couple-2.jpg",
    title: { en: "Shared Smiles", te: "మధుర క్షణాలు" },
  },
  {
    src: "/images/couple-1.jpg",
    title: { en: "A Sacred Promise", te: "పవిత్ర వాగ్దానం" },
  },
];

export default function WeddingExperience() {
  const [lang, setLang] = useState<Lang>("en");
  const [gateOpen, setGateOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [activeChapter, setActiveChapter] = useState(CHAPTERS[0].id);
  const [litWicks, setLitWicks] = useState(1);
  const [flippedEvents, setFlippedEvents] = useState<Record<string, boolean>>({});
  const [blessingCount, setBlessingCount] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const scrollProgressRef = useRef(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const countdown = useCountdown(WEDDING.muhurtham.isoStart);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  }, []);

  const toggleAudio = useCallback((forceState?: boolean) => {
    const next = forceState !== undefined ? forceState : !soundOn;
    if (next) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!audioCtxRef.current) {
          const ctx = new AudioCtx();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = 196; // gentle tanpura-like G3 drone
          gain.gain.value = 0.025;
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          audioCtxRef.current = ctx;
          oscRef.current = osc;
          gainRef.current = gain;
        } else if (audioCtxRef.current.state === "suspended") {
          audioCtxRef.current.resume();
        }
        if (gainRef.current) gainRef.current.gain.value = 0.025;
        setSoundOn(true);
      } catch {
        setSoundOn(false);
      }
    } else {
      if (gainRef.current) gainRef.current.gain.value = 0;
      setSoundOn(false);
    }
  }, [soundOn]);

  // Lenis + GSAP ScrollTrigger sync
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!prefersReducedMotion) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollProgressRef.current =
        maxScroll > 0 ? window.scrollY / maxScroll : 0;

      // Determine active chapter
      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          setActiveChapter(CHAPTERS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      cancelAnimationFrame(rafId);
      lenis?.destroy();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const openInvitation = (withSound: boolean) => {
    setGateOpen(true);
    if (withSound) toggleAudio(true);
  };

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const downloadIcs = () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Suchita & Pavan Kalyan//Wedding//EN",
      "BEGIN:VEVENT",
      "DTSTART;TZID=Asia/Kolkata:20261218T090000",
      "DTEND;TZID=Asia/Kolkata:20261219T060000",
      "SUMMARY:Suchita & Pavan Kalyan — Wedding Celebrations",
      "LOCATION:Hari Convention Hall, Nimmada Junction",
      `DESCRIPTION:Sumuhurtham at 3:44 AM (early hours of 19 Dec 2026). Maps: ${WEDDING.venue.mapsUrl}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "suchita-pavan-wedding.ics";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    const shareData = {
      title:
        lang === "en"
          ? "Suchita & Pavan Kalyan · 18 December 2026"
          : "సుచిత & పవన్ కళ్యాణ్ · 18 డిసెంబర్ 2026",
      text:
        lang === "en"
          ? "You are cordially invited to the wedding of Suchita & Pavan Kalyan at Hari Convention Hall, Nimmada Junction."
          : "హరి కన్వెన్షన్స్, నిమ్మాడ జంక్షన్ వద్ద జరుగు సుచిత & పవన్ కళ్యాణ్ వివాహ వేడుకకు ఆహ్వానం.",
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast(
        lang === "en" ? "Invitation link copied" : "ఆహ్వాన లింక్ కాపీ చేయబడింది"
      );
    } catch {
      showToast(window.location.href);
    }
  };

  return (
    <div className={lang === "te" ? "font-te" : ""}>
      <TempleCanvas
        scrollProgressRef={scrollProgressRef}
        litWicks={litWicks}
        blessingCount={blessingCount}
        gateOpen={gateOpen}
      />

      {/* ==================== OPENING GATE ==================== */}
      {!gateOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Gate"
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#070d1f]/85 px-6 py-8 text-center backdrop-blur-md"
        >
          <div className="flex w-full max-w-4xl items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d9bc77]/35 bg-[#0d152c]/80 px-3 py-1 text-xs">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-1.5 py-0.5 transition ${lang === "en" ? "text-[#f3dd9e] underline underline-offset-4" : "text-[#f5ecd9]/60"}`}
              >
                English
              </button>
              <span className="text-[#d9bc77]/40">·</span>
              <button
                type="button"
                onClick={() => setLang("te")}
                className={`px-1.5 py-0.5 transition ${lang === "te" ? "text-[#f3dd9e] underline underline-offset-4" : "text-[#f5ecd9]/60"}`}
              >
                తెలుగు
              </button>
            </div>
            <button
              type="button"
              onClick={() => openInvitation(false)}
              className="text-xs uppercase tracking-[0.2em] text-[#f5ecd9]/75 hover:text-[#d9bc77]"
            >
              {lang === "en" ? "Skip" : "దాటవేయి"}
            </button>
          </div>

          <div className="flex max-w-lg flex-col items-center gap-5">
            <button
              type="button"
              onClick={() => openInvitation(true)}
              className="group relative flex h-24 w-24 items-center justify-center rounded-full border border-[#d9bc77]/60 bg-[#d9bc77]/10 text-[#f3dd9e] transition hover:scale-105"
              aria-label={
                lang === "en" ? "Tap the chakra to open" : "తెరవడానికి చక్రాన్ని తాకండి"
              }
            >
              <span className="chakra-pulse absolute inset-0 rounded-full border border-[#d9bc77]/50" />
              <span className="text-lg tracking-[0.2em]">{WEDDING.monogram}</span>
            </button>
            <p className="text-xs uppercase tracking-[0.28em] text-[#d9bc77]">
              {WEDDING.familyBanner[lang]}
            </p>
            <h1 className="text-4xl font-light tracking-wide text-[#fff7e6] sm:text-5xl">
              {WEDDING.bride.name[lang]}{" "}
              <em className="italic text-[#d9bc77]">&amp;</em>{" "}
              {WEDDING.groom.name[lang]}
            </h1>
            <p className="text-sm tracking-[0.16em] text-[#f5ecd9]/80">
              {lang === "en"
                ? "18 December 2026 · Nimmada Junction"
                : "18 డిసెంబర్ 2026 · నిమ్మాడ జంక్షన్"}
            </p>
            <div className="flex flex-col items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => openInvitation(true)}
                className="rounded-full border border-[#d9bc77] bg-[#d9bc77]/15 px-7 py-2.5 text-sm uppercase tracking-[0.2em] text-[#fff7e6] transition hover:bg-[#d9bc77] hover:text-[#070d1f]"
              >
                {lang === "en" ? "Open the invitation" : "ఆహ్వానం తెరవండి"}
              </button>
              <span className="text-[11px] tracking-[0.18em] text-[#f5ecd9]/60">
                {lang === "en" ? "with gentle temple sound" : "మృదువైన నాదంతో"}
              </span>
            </div>
          </div>

          <p className="text-xs tracking-[0.2em] text-[#d9bc77]/70">
            {WEDDING.invocation[lang]}
          </p>
        </div>
      )}

      {/* ==================== CORNER CONTROLS ==================== */}
      <div className="fixed right-4 top-4 z-40 flex items-center gap-2">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#d9bc77]/35 bg-[#070d1f]/80 px-3 py-1.5 text-xs backdrop-blur-md">
          <button
            type="button"
            onClick={() => setLang("en")}
            className={lang === "en" ? "font-semibold text-[#d9bc77]" : "text-[#f5ecd9]/65"}
          >
            EN
          </button>
          <span className="text-[#d9bc77]/40">·</span>
          <button
            type="button"
            onClick={() => setLang("te")}
            className={lang === "te" ? "font-semibold text-[#d9bc77]" : "text-[#f5ecd9]/65"}
          >
            తె
          </button>
        </div>
        <button
          type="button"
          onClick={() => toggleAudio()}
          aria-label="Toggle temple audio"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d9bc77]/35 bg-[#070d1f]/80 text-[#d9bc77] backdrop-blur-md transition hover:border-[#d9bc77]"
        >
          {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>
        <button
          type="button"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
            setGateOpen(false);
          }}
          aria-label="Replay opening"
          title={lang === "en" ? "Replay opening" : "మళ్ళీ చూడండి"}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d9bc77]/35 bg-[#070d1f]/80 text-[#d9bc77] backdrop-blur-md transition hover:border-[#d9bc77]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* ==================== CHAPTER RAIL (THE THREAD) ==================== */}
      <nav
        aria-label="Invitation Chapters"
        className="fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 md:flex"
      >
        {CHAPTERS.map((ch) => {
          const isActive = activeChapter === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollToChapter(ch.id)}
              className="group flex items-center gap-2.5 text-left"
            >
              <span
                className={`h-2.5 w-2.5 rounded-full border transition-all ${
                  isActive
                    ? "scale-125 border-[#f3dd9e] bg-[#d9bc77]"
                    : "border-[#d9bc77]/50 bg-transparent group-hover:border-[#d9bc77]"
                }`}
              />
              <span
                className={`text-[11px] uppercase tracking-[0.18em] transition ${
                  isActive
                    ? "text-[#f3dd9e] opacity-100"
                    : "text-[#f5ecd9]/50 opacity-0 group-hover:opacity-100"
                }`}
              >
                {ch.numeral} · {ch.label[lang]}
              </span>
            </button>
          );
        })}
      </nav>

      {/* ==================== MAIN CHAPTERS ==================== */}
      <main className="relative z-10">
        {/* I · PORTRAIT / ARRIVAL */}
        <section
          id="ch-portrait"
          className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center"
        >
          <div className="max-w-2xl space-y-5">
            <div className="mx-auto h-64 w-48 overflow-hidden rounded-full border-2 border-[#d9bc77]/65 p-1 shadow-2xl sm:h-72 sm:w-52">
              <img
                src="/images/couple-3.jpg"
                alt="Suchita and Pavan Kalyan"
                className="h-full w-full rounded-full object-cover object-top"
              />
            </div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#d9bc77]">
              {WEDDING.familyBanner[lang]}
            </p>
            <h1 className="text-5xl font-light leading-tight tracking-wide text-[#fff7e6] sm:text-7xl">
              {WEDDING.bride.name[lang]}
              <span className="block text-3xl italic text-[#d9bc77] sm:text-4xl">
                &amp;
              </span>
              {WEDDING.groom.name[lang]}
            </h1>
            <span className="gold-rule" aria-hidden="true" />
            <p className="text-sm tracking-[0.16em] text-[#f5ecd9]/85 sm:text-base">
              {WEDDING.dateMeta[lang]}
            </p>
            <div className="pt-8">
              <button
                type="button"
                onClick={() => scrollToChapter("ch-subhalekha")}
                className="inline-flex flex-col items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#d9bc77]/85 hover:text-[#f3dd9e]"
              >
                <span>{lang === "en" ? "Scroll" : "క్రిందికి స్క్రోల్ చేయండి"}</span>
                <ChevronDown className="h-4 w-4 animate-bounce" />
              </button>
            </div>
          </div>
        </section>

        {/* II · SUBHALEKHA (BRIDE SIDE FIRST) */}
        <section
          id="ch-subhalekha"
          className="flex min-h-screen items-center justify-center px-4 py-20 sm:px-6"
        >
          <article className="temple-card w-full max-w-2xl rounded-2xl px-6 py-10 text-center sm:px-12 sm:py-14">
            <p className="text-xs uppercase tracking-[0.24em] text-[#d9bc77]">
              {WEDDING.invocation[lang]}
            </p>

            {lang === "te" && (
              <p className="mt-4 text-sm leading-relaxed text-[#f3dd9e]/90">
                {WEDDING.slokamTe[0]}
                <br />
                {WEDDING.slokamTe[1]}
              </p>
            )}

            <span className="gold-rule my-6" aria-hidden="true" />

            <h2 className="text-2xl font-normal tracking-wide text-[#fff7e6] sm:text-3xl">
              {WEDDING.bride.parents[lang]}
            </h2>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#d9bc77]/85">
              {WEDDING.bride.hometown[lang]}
            </p>

            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[#f5ecd9]/85">
              {WEDDING.bride.relation[lang]}
            </p>

            <div className="my-8 space-y-2">
              <p className="text-xs uppercase tracking-[0.22em] text-[#d9bc77]">
                {WEDDING.bride.role[lang]}
              </p>
              <p className="text-4xl font-light text-[#fff7e6] sm:text-5xl">
                {WEDDING.bride.name[lang]}
              </p>
              <p className="py-1 text-lg italic text-[#d9bc77]">
                {lang === "en" ? "with" : "—"}
              </p>
              <p className="text-xs uppercase tracking-[0.22em] text-[#d9bc77]">
                {WEDDING.groom.role[lang]}
              </p>
              <p className="text-4xl font-light text-[#fff7e6] sm:text-5xl">
                {WEDDING.groom.name[lang]}
              </p>
              <p className="mx-auto max-w-md pt-2 text-sm leading-relaxed text-[#f5ecd9]/80">
                {WEDDING.groom.parents[lang]}
                <br />
                <span className="text-xs text-[#f5ecd9]/65">
                  ({WEDDING.groom.grandparents[lang]})
                </span>
              </p>
            </div>

            <span className="gold-rule my-6" aria-hidden="true" />

            <p className="mx-auto max-w-lg text-sm leading-relaxed text-[#f5ecd9]/90 sm:text-base">
              {WEDDING.panchangam[lang]}
            </p>
            <p className="mt-3 text-base font-medium tracking-wide text-[#d9bc77]">
              {lang === "en"
                ? `at ${WEDDING.venue.name.en}, ${WEDDING.venue.place.en}`
                : `${WEDDING.venue.name.te}, ${WEDDING.venue.place.te} నందు`}
            </p>
          </article>
        </section>

        {/* III · SUMUHURTHAM (5-WICK LAMP + KNOTS + COUNTDOWN) */}
        <section
          id="ch-muhurtham"
          className="flex min-h-screen items-center justify-center px-4 py-20 sm:px-6"
        >
          <div className="temple-card w-full max-w-3xl rounded-2xl px-6 py-10 text-center sm:px-10 sm:py-14">
            {/* Three-knots Mangalasutram SVG */}
            <svg
              className="mx-auto mb-4 h-16 w-64"
              viewBox="0 0 320 120"
              aria-hidden="true"
            >
              <path
                d="M6 60 C 40 60, 60 60, 82 60 C 92 60, 88 40, 100 40 C 114 40, 112 64, 98 64 C 88 64, 92 50, 102 50 C 110 50, 108 60, 118 60 C 126 60, 130 60, 142 60 C 152 60, 148 40, 160 40 C 174 40, 172 64, 158 64 C 148 64, 152 50, 162 50 C 170 50, 168 60, 178 60 C 186 60, 190 60, 202 60 C 212 60, 208 40, 220 40 C 234 40, 232 64, 218 64 C 208 64, 212 50, 222 50 C 230 50, 228 60, 238 60 C 250 60, 280 60, 314 60"
                fill="none"
                stroke="#d9bc77"
                strokeWidth="2.4"
              />
              <circle cx="101" cy="52" r="3.8" fill="#f3dd9e" />
              <circle cx="161" cy="52" r="3.8" fill="#f3dd9e" />
              <circle cx="221" cy="52" r="3.8" fill="#f3dd9e" />
              <path
                d="M160 66 l -7 9 l 7 11 l 7 -11 z"
                fill="#d9bc77"
              />
            </svg>

            <p className="text-xs uppercase tracking-[0.28em] text-[#d9bc77]">
              {lang === "en" ? "Sumuhurtham" : "సుముహూర్తం"}
            </p>
            <p className="mt-2 text-5xl font-light tracking-wider text-[#fff7e6] sm:text-6xl">
              {WEDDING.muhurtham.timeDisplay}
              <span className="ml-1.5 text-xl uppercase text-[#d9bc77]">
                {WEDDING.muhurtham.ampm}
              </span>
            </p>
            <p className="mt-2 text-base text-[#f5ecd9]/90">
              {WEDDING.muhurtham.when[lang]}
            </p>
            <p className="mt-1 text-sm tracking-wide text-[#d9bc77]">
              {WEDDING.muhurtham.nakshatram[lang]}
            </p>

            {/* Interactive 5-wick Kuthuvilakku medallions */}
            <div className="mt-8">
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#f5ecd9]/70">
                {lang === "en"
                  ? "Light the five wicks of the Kuthuvilakku"
                  : "కుత్తువిళక్కు ఐదు వత్తులను వెలిగించండి"}
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {WEDDING.muhurtham.medallions.map((m, idx) => {
                  const isLit = idx < litWicks;
                  return (
                    <button
                      key={m.label.en}
                      type="button"
                      onClick={() =>
                        setLitWicks((prev) => Math.max(prev, idx + 1))
                      }
                      className={`flex flex-col items-center justify-center rounded-xl border p-3 transition ${
                        isLit
                          ? "border-[#d9bc77] bg-[#d9bc77]/15 text-[#fff7e6]"
                          : "border-[#d9bc77]/25 bg-[#070d1f]/60 text-[#f5ecd9]/50 hover:border-[#d9bc77]/60"
                      }`}
                    >
                      <Flame
                        className={`mb-1.5 h-5 w-5 ${
                          isLit ? "text-[#ffaa33]" : "text-[#d9bc77]/35"
                        }`}
                      />
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#d9bc77]">
                        {m.label[lang]}
                      </span>
                      <span className="mt-0.5 text-sm font-medium">
                        {isLit ? m.value[lang] : "···"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <span className="gold-rule my-7" aria-hidden="true" />

            {/* Countdown */}
            <div className="grid grid-cols-4 gap-2 sm:mx-auto sm:max-w-md">
              {[
                { val: countdown.days, en: "Days", te: "రోజులు" },
                { val: countdown.hours, en: "Hours", te: "గంటలు" },
                { val: countdown.minutes, en: "Mins", te: "నిమిషాలు" },
                { val: countdown.seconds, en: "Secs", te: "సెకన్లు" },
              ].map((item) => (
                <div
                  key={item.en}
                  className="rounded-xl border border-[#d9bc77]/25 bg-[#070d1f]/65 py-3"
                >
                  <p className="text-2xl font-light text-[#fff7e6] sm:text-3xl">
                    {String(item.val).padStart(2, "0")}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#d9bc77]">
                    {lang === "en" ? item.en : item.te}
                  </p>
                </div>
              ))}
            </div>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[#f5ecd9]/75">
              {WEDDING.muhurtham.skyNote[lang]}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={WEDDING.venue.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#d9bc77]/50 bg-[#d9bc77]/10 px-5 py-2 text-xs uppercase tracking-[0.18em] text-[#f3dd9e] transition hover:bg-[#d9bc77] hover:text-[#070d1f]"
              >
                <Calendar className="h-3.5 w-3.5" />
                {lang === "en" ? "Google Calendar" : "గూగుల్ క్యాలెండర్"}
              </a>
              <button
                type="button"
                onClick={downloadIcs}
                className="inline-flex items-center gap-2 rounded-full border border-[#d9bc77]/35 px-5 py-2 text-xs uppercase tracking-[0.18em] text-[#f5ecd9]/85 transition hover:border-[#d9bc77] hover:text-[#f3dd9e]"
              >
                {lang === "en" ? "Download .ics" : ".ics డౌన్‌లోడ్"}
              </button>
            </div>
          </div>
        </section>

        {/* IV · THE PROGRAMME (6 CELEBRATIONS AS INTERACTIVE FLIP CARDS) */}
        <section
          id="ch-programme"
          className="mx-auto max-w-5xl px-4 py-24 sm:px-6"
        >
          <header className="mb-12 text-center">
            <p className="text-xs uppercase tracking-[0.28em] text-[#d9bc77]">
              {lang === "en" ? "The programme" : "వేడుకల క్రమం"}
            </p>
            <h2 className="mt-2 text-3xl font-light text-[#fff7e6] sm:text-5xl">
              {lang === "en"
                ? "Friday, 18 December 2026"
                : "శుక్రవారం, 18 డిసెంబర్ 2026"}
            </h2>
            <p className="mt-2 text-sm tracking-wide text-[#f5ecd9]/75">
              {WEDDING.venue.name[lang]}, {WEDDING.venue.place[lang]}
            </p>
          </header>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WEDDING.programme.map((ev) => {
              const isFlipped = !!flippedEvents[ev.id];
              return (
                <div
                  key={ev.id}
                  className={`temple-card flex flex-col justify-between rounded-2xl p-6 transition ${
                    ev.isMuhurtham ? "border-[#d9bc77]/65" : ""
                  }`}
                >
                  {!isFlipped ? (
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-[0.2em] text-[#d9bc77]">
                          {lang === "en" ? ev.timeEn : ev.timeTe}
                        </span>
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: ev.accentHex }}
                        />
                      </div>
                      <h3 className="mt-3 text-2xl font-normal text-[#fff7e6]">
                        {ev.title[lang]}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#f5ecd9]/80">
                        {ev.description[lang]}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-xs uppercase tracking-[0.2em] text-[#d9bc77]">
                        {ev.title[lang]}
                      </p>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-[#f5ecd9]/55">
                          {lang === "en" ? "Venue" : "వేదిక"}
                        </p>
                        <p className="text-sm text-[#fff7e6]">{ev.venue[lang]}</p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-[#f5ecd9]/55">
                          {lang === "en" ? "Attire" : "వస్త్రధారణ"}
                        </p>
                        <p className="text-sm text-[#fff7e6]">
                          {ev.dressCode[lang]}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        {ev.swatches.map((sw) => (
                          <span
                            key={sw.name}
                            title={sw.name}
                            className="h-5 w-5 rounded-full border border-white/25"
                            style={{ backgroundColor: sw.hex }}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-6 border-t border-[#d9bc77]/20 pt-3">
                    <button
                      type="button"
                      onClick={() =>
                        setFlippedEvents((prev) => ({
                          ...prev,
                          [ev.id]: !prev[ev.id],
                        }))
                      }
                      className="text-xs uppercase tracking-[0.18em] text-[#d9bc77] hover:text-[#f3dd9e]"
                    >
                      {isFlipped
                        ? lang === "en"
                          ? "← Back to schedule"
                          : "← వివరాలు చూడండి"
                        : lang === "en"
                          ? "Venue & attire →"
                          : "వేదిక & వస్త్రధారణ →"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* V · SACRED PROMISE */}
        <section
          id="ch-promise"
          className="mx-auto max-w-5xl px-4 py-24 sm:px-6"
        >
          <header className="mb-10 text-center">
            <p className="text-xs uppercase tracking-[0.28em] text-[#d9bc77]">
              {lang === "en" ? "A sacred promise" : "పవిత్ర వాగ్దానం"}
            </p>
            <h2 className="mt-2 text-2xl font-light italic text-[#fff7e6] sm:text-4xl">
              {lang === "en"
                ? "Two hearts, one promise — for all the lifetimes."
                : "మూడు ముళ్ళ బంధం · ఏడడుగుల అనుబంధం"}
            </h2>
          </header>

          <div className="mb-10 grid gap-5 sm:grid-cols-3">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group temple-card overflow-hidden rounded-2xl p-2 text-left transition hover:border-[#d9bc77]/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d9bc77]"
              >
                <div className="aspect-[4/5] w-full overflow-hidden rounded-xl">
                  <img
                    src={photo.src}
                    alt={photo.title[lang]}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <p className="px-2 pb-1 pt-3 text-center text-sm tracking-wide text-[#f3dd9e]">
                  {photo.title[lang]}
                </p>
              </button>
            ))}
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WEDDING.promises.map((item, i) => (
              <div
                key={item.id}
                className="temple-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <span
                    className="inline-block h-1 w-10 rounded-full"
                    style={{ backgroundColor: item.accent }}
                  />
                  <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#d9bc77]">
                    0{i + 1}
                  </p>
                  <h3 className="mt-1 text-xl text-[#fff7e6]">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#f5ecd9]/80">
                    {item.caption[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-[#f5ecd9]/80 sm:text-base">
            {lang === "en"
              ? "Under the blessings of elders and Vedic chants, Suchita and Pavan Kalyan step together into a lifetime of love, harmony and shared dreams."
              : "పెద్దల ఆశీస్సులతో, వేద మంత్రాల సాక్షిగా సుచిత మరియు పవన్ కళ్యాణ్ జీవితాంతం తోడునీడగా నిలిచే ఈ శుభ తరుణాన మీ ఆశీస్సులే మాకు శ్రీరామరక్ష."}
          </p>
        </section>

        {/* VI · AKSHINTALU */}
        <section
          id="ch-akshintalu"
          className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6"
        >
          <p className="text-xs uppercase tracking-[0.28em] text-[#d9bc77]">
            {lang === "en" ? "Akshintalu" : "అక్షింతలు"}
          </p>
          <h2 className="mt-2 mb-8 text-3xl font-light text-[#fff7e6] sm:text-5xl">
            {lang === "en"
              ? "Shower your blessings"
              : "మీ ఆశీస్సులు కురిపించండి"}
          </h2>

          <AkshintaluBox
            lang={lang}
            onBlessing={() => setBlessingCount((c) => c + 1)}
            totalBlessings={blessingCount}
          />
        </section>

        {/* VII · VENUE & CORDIAL CLOSING */}
        <section
          id="ch-venue"
          className="mx-auto max-w-4xl px-4 pb-24 pt-16 text-center sm:px-6"
        >
          <div className="temple-card rounded-2xl px-6 py-10 sm:px-12 sm:py-14">
            <p className="text-xs uppercase tracking-[0.28em] text-[#d9bc77]">
              {lang === "en" ? "The venue" : "కళ్యాణవేదిక"}
            </p>
            <h2 className="mt-2 text-3xl font-light text-[#fff7e6] sm:text-5xl">
              {WEDDING.venue.name[lang]}
            </h2>
            <p className="mt-1 text-base text-[#d9bc77]">
              {WEDDING.venue.place[lang]}
            </p>

            <div className="mt-8 overflow-hidden rounded-xl border border-[#d9bc77]/30">
              <iframe
                title="Map to Hari Convention Hall, Nimmada Junction"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={WEDDING.venue.embedUrl}
                className="h-64 w-full border-0 sm:h-80"
              />
            </div>

            <nav
              aria-label="Venue actions"
              className="mt-6 flex flex-wrap items-center justify-center gap-3"
            >
              <a
                href={WEDDING.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#d9bc77] bg-[#d9bc77]/15 px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-[#fff7e6] transition hover:bg-[#d9bc77] hover:text-[#070d1f]"
              >
                <MapPin className="h-3.5 w-3.5" />
                {lang === "en" ? "Directions ↗" : "దారి ↗"}
              </a>
              <a
                href={WEDDING.venue.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#d9bc77]/40 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#f3dd9e] transition hover:border-[#d9bc77]"
              >
                <Calendar className="h-3.5 w-3.5" />
                {lang === "en" ? "Add to calendar ↗" : "క్యాలెండర్‌కు జోడించండి ↗"}
              </a>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 rounded-full border border-[#d9bc77]/40 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#f3dd9e] transition hover:border-[#d9bc77]"
              >
                <Share2 className="h-3.5 w-3.5" />
                {lang === "en" ? "Share" : "షేర్"}
              </button>
            </nav>

            <span className="gold-rule my-10" aria-hidden="true" />

            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.26em] text-[#d9bc77]">
                {lang === "en" ? "Yours cordially" : "భవదీయులు"}
              </p>
              <p className="text-2xl font-normal text-[#fff7e6]">
                {WEDDING.cordial.hosts[lang]}
              </p>
              <p className="text-sm text-[#f5ecd9]/75">
                {WEDDING.cordial.address[lang]}
              </p>
              <p className="pt-1 text-sm italic text-[#d9bc77]/90">
                {WEDDING.cordial.compliments[lang]}
              </p>
            </div>

            <blockquote className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-[#f5ecd9]/85 sm:text-base">
              {WEDDING.cordial.closingQuote[lang]}
            </blockquote>

            {lang === "te" && (
              <p className="mt-6 text-base leading-relaxed text-[#f3dd9e]">
                {WEDDING.cordial.kanukaTe[0]}
                <br />
                {WEDDING.cordial.kanukaTe[1]}
                <br />
                {WEDDING.cordial.kanukaTe[2]}
              </p>
            )}

            <footer className="mt-10 flex flex-col items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#d9bc77]/60 bg-[#d9bc77]/10 text-lg tracking-widest text-[#f3dd9e]">
                {WEDDING.monogram}
              </div>
              <p className="text-xs tracking-[0.16em] text-[#f5ecd9]/70">
                {WEDDING.cordial.colophon[lang]}
              </p>
              <button
                type="button"
                onClick={() => scrollToChapter("ch-portrait")}
                className="text-xs uppercase tracking-[0.2em] text-[#d9bc77] hover:text-[#f3dd9e]"
              >
                {lang === "en" ? "↑ Return to top" : "↑ పైకి వెళ్ళండి"}
              </button>
            </footer>
          </div>
        </section>
      </main>

      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Couple Portrait"
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040814]/92 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#d9bc77]/45 bg-[#070d1f]/80 text-[#f3dd9e] hover:border-[#d9bc77]"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(
                (lightboxIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
              );
            }}
            aria-label="Previous"
            className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#d9bc77]/45 bg-[#070d1f]/80 text-[#f3dd9e] hover:border-[#d9bc77] sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <figure
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85vh] max-w-3xl flex-col items-center gap-3"
          >
            <img
              src={GALLERY_PHOTOS[lightboxIdx].src}
              alt={GALLERY_PHOTOS[lightboxIdx].title[lang]}
              className="max-h-[75vh] w-auto rounded-xl border border-[#d9bc77]/45 object-contain shadow-2xl"
            />
            <figcaption className="text-sm tracking-wider text-[#f3dd9e]">
              {GALLERY_PHOTOS[lightboxIdx].title[lang]}
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % GALLERY_PHOTOS.length);
            }}
            aria-label="Next"
            className="absolute right-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#d9bc77]/45 bg-[#070d1f]/80 text-[#f3dd9e] hover:border-[#d9bc77] sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#d9bc77]/60 bg-[#070d1f]/95 px-5 py-2 text-xs tracking-wider text-[#f3dd9e] shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
