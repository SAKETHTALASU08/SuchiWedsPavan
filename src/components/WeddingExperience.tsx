"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Lenis from "lenis";
import {
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Flame,
  MapPin,
  Phone,
  RotateCcw,
  Share2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import PhotoSlider from "@/components/PhotoSlider";
import { CHAPTERS, Lang, PROGRAMME_GROUPS, WEDDING } from "@/data/wedding";

const TempleCanvas = dynamic(() => import("@/components/TempleCanvas"), {
  ssr: false,
});

const AkshintaluBox = dynamic(() => import("@/components/AkshintaluBox"), {
  ssr: false,
  loading: () => (
    <div className="mx-auto aspect-[2/3] w-full max-w-md animate-pulse rounded-2xl border border-[#e2c885]/30 bg-[#0d152c]/80" />
  ),
});

const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAiIGhlaWdodD0iNyIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAiIGhlaWdodD0iNyIgZmlsbD0iIzE0MWMzOCIvPjwvc3ZnPg==";

const LANG_STORAGE_KEY = "suchi-pavan-lang";

const GALLERY_PHOTOS = [
  {
    src: "/images/couple-7132.jpg",
    title: { en: "Together in Grace", te: "మధుర క్షణాలు" },
    alt: {
      en: "Suchita and Pavan Kalyan holding hands beneath illuminated floral arches",
      te: "పూల తోరణాల క్రింద చేతులు పట్టుకుని ఉన్న సుచిత మరియు పవన్ కళ్యాణ్",
    },
  },
  {
    src: "/images/couple-shore.jpg",
    title: { en: "By the Shore", te: "సాగర తీరాన" },
    alt: {
      en: "Suchita and Pavan Kalyan smiling at each other near the palm trees",
      te: "కొబ్బరి చెట్ల వద్ద ఒకరినొకరు చూసి నవ్వుతున్న సుచిత మరియు పవన్ కళ్యాణ్",
    },
  },
  {
    src: "/images/couple-engagement.jpg",
    title: { en: "Blessed Beginnings", te: "శుభారంభం" },
    alt: {
      en: "Suchita and Pavan Kalyan holding hands before marigold garlands",
      te: "బంతిపూల తోరణాల ముందు చేతులు పట్టుకుని ఉన్న సుచిత మరియు పవన్ కళ్యాణ్",
    },
  },
];

function useCountdown(isoTarget: string) {
  const [remaining, setRemaining] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    passed: boolean;
  } | null>(null);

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
    const initId = setTimeout(update, 0);
    const id = setInterval(update, 1000);
    return () => {
      clearTimeout(initId);
      clearInterval(id);
    };
  }, [isoTarget]);

  return remaining;
}

/* Gold lotus seal around the monogram on the opening screen */
function GateSeal() {
  const [first, second] = WEDDING.monogram.split("&").map((x) => x.trim());
  return (
    <>
      <span className="chakra-pulse absolute inset-[12%] rounded-full border border-[#e2c885]/60" />
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full drop-shadow-[0_0_18px_rgba(226,200,133,0.35)]" aria-hidden="true">
        <defs>
          <linearGradient id="seal-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff1c4" />
            <stop offset="0.5" stopColor="#c9a24e" />
            <stop offset="1" stopColor="#f5e2a8" />
          </linearGradient>
          <radialGradient id="seal-core">
            <stop offset="0" stopColor="#2a2340" />
            <stop offset="1" stopColor="#0b1126" />
          </radialGradient>
        </defs>
        <g className="seal-petals" fill="url(#seal-gold)" fillOpacity="0.18" stroke="url(#seal-gold)" strokeWidth="0.8">
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} d="M60 1 C67 7 68 13 60 20 C52 13 53 7 60 1 Z" transform={`rotate(${i * 22.5} 60 60)`} />
          ))}
        </g>
        <circle cx="60" cy="60" r="46" fill="url(#seal-core)" stroke="url(#seal-gold)" strokeWidth="2.2" />
        <circle cx="60" cy="60" r="42" fill="none" stroke="url(#seal-gold)" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="0.1 4.8" />
        <circle cx="60" cy="60" r="38.5" fill="none" stroke="url(#seal-gold)" strokeWidth="0.6" />
      </svg>
      <span className="font-script seal-text relative flex items-center gap-1 text-3xl text-[#fff1c4] sm:text-4xl [@media(max-height:640px)]:text-xl">
        {first}
        <span className="text-[0.7em] text-[#e2c885]">&amp;</span>
        {second}
      </span>
    </>
  );
}

export default function WeddingExperience() {
  const [lang, setLang] = useState<Lang>("en");
  const [gateOpen, setGateOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [activeChapter, setActiveChapter] = useState(CHAPTERS[0].id);
  const [litWicks, setLitWicks] = useState(1);
  const [expandedEvents, setExpandedEvents] = useState<Record<string, boolean>>({});
  const [blessingCount, setBlessingCount] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [lowPower, setLowPower] = useState(true); // assume lite until checked: never flash heavy WebGL on weak phones

  const scrollProgressRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const countdown = useCountdown(WEDDING.muhurtham.isoStart);

  // Skip the full-screen WebGL scene on weak / data-saving / reduced-motion devices
  useEffect(() => {
    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean; effectiveType?: string };
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const slowNet =
      !!nav.connection?.saveData ||
      ["slow-2g", "2g", "3g"].includes(nav.connection?.effectiveType ?? "");
    const weak =
      (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) ||
      (navigator.hardwareConcurrency !== undefined && navigator.hardwareConcurrency <= 2);
    const id = setTimeout(() => setLowPower(reduced || slowNet || weak), 0);
    return () => clearTimeout(id);
  }, []);

  // Restore language preference
  useEffect(() => {
    const id = setTimeout(() => {
      try {
        const saved = localStorage.getItem(LANG_STORAGE_KEY);
        if (saved === "te" || saved === "en") {
          setLang(saved);
          document.documentElement.lang = saved;
        }
      } catch {
        // ignore
      }
    }, 0);
    return () => clearTimeout(id);
  }, []);

  const updateLang = useCallback((next: Lang) => {
    setLang(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  }, []);

  const startWeddingAudio = useCallback(() => {
    try {
      if (!audioRef.current) {
        const audio = new Audio("/audio/wedding.mp3");
        audio.loop = true;
        audio.volume = 0.6;
        audioRef.current = audio;
      } else {
        audioRef.current.volume = 0.6;
      }
      const playPromise = audioRef.current.play();
      setSoundOn(true);
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => setSoundOn(false));
      }
    } catch {
      setSoundOn(false);
    }
  }, []);

  const openInvitation = useCallback(() => {
    setGateOpen(true);
    startWeddingAudio();
  }, [startWeddingAudio]);

  // Wedding music toggle (plays on "Open the invitation" tap or corner button)
  const toggleAudio = useCallback(() => {
    if (soundOn) {
      audioRef.current?.pause();
      setSoundOn(false);
      return;
    }
    startWeddingAudio();
  }, [soundOn, startWeddingAudio]);

  useEffect(
    () => () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
    },
    []
  );

  // Smooth scroll + chapter tracking (respects reduced motion)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!prefersReducedMotion) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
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

  // Stop touch-scrolling the page behind the gate or lightbox
  const overlayOpen = !gateOpen || lightboxIdx !== null;
  useEffect(() => {
    if (!overlayOpen) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [overlayOpen]);

  // Lightbox keyboard handling
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowLeft")
        setLightboxIdx(
          (i) => ((i ?? 0) - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      if (e.key === "ArrowRight")
        setLightboxIdx((i) => ((i ?? 0) + 1) % GALLERY_PHOTOS.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx]);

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
      `DESCRIPTION:Sumuhurtham on Sat 19 Dec 2026 at 3:44 AM IST (after Friday night 18 Dec). Maps: ${WEDDING.venue.mapsUrl}`,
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
          ? "Suchita & Pavan Kalyan · 18–19 December 2026"
          : "సుచిత & పవన్ కళ్యాణ్ · 18–19 డిసెంబర్ 2026",
      text:
        lang === "en"
          ? "You are cordially invited to the wedding of Suchita & Pavan Kalyan at Hari Convention Hall, Nimmada Junction (Sumuhurtham: Friday night 18 Dec → Sat 19 Dec, 3:44 AM)."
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
      {/* Skip Link for Accessibility */}
      <a
        href="#main-content"
        onClick={() => setGateOpen(true)}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:border focus:border-[#e2c885] focus:bg-[#070d1f] focus:px-5 focus:py-3 focus:text-sm focus:text-[#fff9ec]"
      >
        {lang === "en" ? "Skip to main content" : "ప్రధాన విషయానికి వెళ్ళండి"}
      </a>

      {gateOpen && !lowPower && (
        <TempleCanvas
          scrollProgressRef={scrollProgressRef}
          litWicks={litWicks}
          blessingCount={blessingCount}
          gateOpen={gateOpen}
        />
      )}

      {/* ==================== OPENING GATE ==================== */}
      {!gateOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === "en" ? "Wedding invitation" : "వివాహ ఆహ్వానం"}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between gap-4 overflow-y-auto overscroll-contain bg-[#070d1f]/90 px-6 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] text-center backdrop-blur-md *:shrink-0 sm:py-8"
        >
          <div className="flex w-full max-w-4xl items-center justify-between">
            <div
              className="inline-flex items-center gap-1 rounded-full border border-[#e2c885]/45 bg-[#0d152c]/90 p-1 text-xs"
              role="group"
              aria-label={lang === "en" ? "Language" : "భాష"}
            >
              <button
                type="button"
                onClick={() => updateLang("en")}
                className={`min-h-[44px] rounded-full px-3.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8] ${
                  lang === "en"
                    ? "bg-[#e2c885]/20 font-semibold text-[#f5e2a8]"
                    : "text-[#faf3e3]/80"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => updateLang("te")}
                className={`min-h-[44px] rounded-full px-3.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8] ${
                  lang === "te"
                    ? "bg-[#e2c885]/20 font-semibold text-[#f5e2a8]"
                    : "text-[#faf3e3]/80"
                }`}
              >
                తెలుగు
              </button>
            </div>
            <button
              type="button"
              onClick={() => setGateOpen(true)}
              className="min-h-[44px] px-3 text-xs uppercase tracking-[0.2em] text-[#faf3e3]/90 hover:text-[#f5e2a8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
            >
              {lang === "en" ? "Skip" : "దాటవేయి"}
            </button>
          </div>

          <div className="flex max-w-lg flex-col items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={openInvitation}
              autoFocus
              className="group relative flex h-40 w-40 sm:h-48 sm:w-48 [@media(max-height:640px)]:h-28 [@media(max-height:640px)]:w-28 items-center justify-center rounded-full text-[#f5e2a8] transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
              aria-label={
                lang === "en"
                  ? "Open the wedding invitation"
                  : "వివాహ ఆహ్వానాన్ని తెరవండి"
              }
            >
              <GateSeal />
            </button>
            <p className="text-base font-bold uppercase tracking-[0.18em] text-[#f5e2a8] sm:text-lg">
              {WEDDING.familyBanner[lang]}
            </p>
            <p className="font-script text-5xl text-[#fff9ec] sm:text-6xl">
              {WEDDING.bride.name[lang]}{" "}
              <em className="italic text-[#e2c885]">&amp;</em>{" "}
              {WEDDING.groom.name[lang]}
            </p>
            <p className="text-sm tracking-[0.12em] text-[#faf3e3]/90">
              {lang === "en"
                ? "Friday night, 18 Dec 2026 · 3:44\u00a0AM\u00a0IST"
                : "శుక్రవారం రాత్రి, 18 డిసెం 2026 · 3:44\u00a0AM"}
            </p>
            <div className="flex flex-col items-center gap-2 pt-2">
              <button
                type="button"
                onClick={openInvitation}
                className="min-h-[44px] rounded-full border border-[#e2c885] bg-[#e2c885]/20 px-8 py-3 text-sm uppercase tracking-[0.2em] text-[#fff9ec] transition hover:bg-[#e2c885] hover:text-[#070d1f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
              >
                {lang === "en" ? "Open the invitation" : "ఆహ్వానం తెరవండి"}
              </button>
            </div>
          </div>

          <p className="text-xs tracking-[0.2em] text-[#e2c885]/90">
            {WEDDING.invocation[lang]}
          </p>
        </div>
      )}

      {/* ==================== CORNER CONTROLS (44px+ TOUCH TARGETS) ==================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-[calc(env(safe-area-inset-top)+5rem)] bg-gradient-to-b from-[#070d1f] from-55% to-transparent lg:hidden"
      />
      <div className="fixed right-3 top-[max(0.75rem,env(safe-area-inset-top))] z-40 flex items-center gap-2 sm:right-4 sm:top-4">
        <div
          className="inline-flex items-center rounded-full border border-[#e2c885]/45 bg-[#070d1f]/85 p-0.5 text-xs backdrop-blur-md"
          role="group"
          aria-label={lang === "en" ? "Language" : "భాష"}
        >
          <button
            type="button"
            onClick={() => updateLang("en")}
            className={`min-h-[44px] min-w-[44px] rounded-full px-2.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8] ${
              lang === "en"
                ? "bg-[#e2c885]/20 font-semibold text-[#f5e2a8]"
                : "text-[#faf3e3]/80"
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => updateLang("te")}
            className={`min-h-[44px] min-w-[44px] rounded-full px-2.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8] ${
              lang === "te"
                ? "bg-[#e2c885]/20 font-semibold text-[#f5e2a8]"
                : "text-[#faf3e3]/80"
            }`}
          >
            తె
          </button>
        </div>
        <button
          type="button"
          onClick={toggleAudio}
          aria-label={
            lang === "en"
              ? soundOn ? "Mute wedding music" : "Play wedding music"
              : soundOn ? "శబ్దం ఆపండి" : "ఆలయ శబ్దం ఆన్ చేయండి"
          }
          aria-pressed={soundOn}
          title={lang === "en" ? (soundOn ? "Mute sound" : "Play wedding music") : (soundOn ? "శబ్దం ఆపండి" : "ఆలయ శబ్దం ఆన్ చేయండి")}
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#e2c885]/45 bg-[#070d1f]/85 text-[#f5e2a8] backdrop-blur-md transition hover:border-[#e2c885] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
        >
          {soundOn ? (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "instant" });
            setGateOpen(false);
          }}
          aria-label={lang === "en" ? "Replay opening" : "మళ్ళీ చూడండి"}
          title={lang === "en" ? "Replay opening" : "మళ్ళీ చూడండి"}
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#e2c885]/45 bg-[#070d1f]/85 text-[#f5e2a8] backdrop-blur-md transition hover:border-[#e2c885] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* ==================== CHAPTER RAIL ==================== */}
      <nav
        aria-label={lang === "en" ? "Invitation chapters" : "ఆహ్వాన విభాగాలు"}
        className="fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 lg:flex"
      >
        {CHAPTERS.map((ch) => {
          const isActive = activeChapter === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollToChapter(ch.id)}
              className="group flex min-h-[32px] items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
            >
              <span
                className={`h-2.5 w-2.5 rounded-full border transition-all ${
                  isActive
                    ? "scale-125 border-[#f5e2a8] bg-[#e2c885]"
                    : "border-[#e2c885]/60 bg-transparent group-hover:border-[#e2c885]"
                }`}
              />
              <span
                className={`text-xs uppercase tracking-[0.16em] transition ${
                  isActive
                    ? "text-[#f5e2a8] opacity-100"
                    : "text-[#faf3e3]/70 opacity-0 group-hover:opacity-100"
                }`}
              >
                {ch.numeral} · {ch.label[lang]}
              </span>
            </button>
          );
        })}
      </nav>

      {/* ==================== MAIN CHAPTERS ==================== */}
      <main id="main-content" className="relative z-10">
        {/* I · PORTRAIT / ARRIVAL */}
        <section
          id="ch-portrait"
          className="flex min-h-svh flex-col items-center justify-center px-5 py-20 text-center sm:py-24 [@media(max-height:620px)]:pb-16 [@media(max-height:620px)]:pt-[4.5rem]"
        >
          <div className="max-w-2xl space-y-3 sm:space-y-5 [@media(max-height:620px)]:space-y-1.5">
            <div className="relative mx-auto aspect-[3/4] h-[min(16rem,28svh)] overflow-hidden [@media(max-height:620px)]:h-28 rounded-full border-2 border-[#e2c885]/70 p-1 shadow-2xl sm:h-72">
              <Image
                src="/images/couple-7132.jpg"
                alt={
                  lang === "en"
                    ? "Suchita and Pavan Kalyan beneath illuminated floral arches"
                    : "పూల తోరణాల క్రింద సుచిత మరియు పవన్ కళ్యాణ్"
                }
                fill
                priority
                sizes="(max-width: 640px) 192px, 208px"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                className="rounded-full object-cover object-top"
              />
            </div>
            <p className="text-base font-bold uppercase tracking-[0.18em] text-[#f5e2a8] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] sm:text-lg">
              {WEDDING.familyBanner[lang]}
            </p>
            <h1 className="font-script text-5xl text-[#fff9ec] sm:text-8xl [@media(max-height:620px)]:text-4xl">
              {WEDDING.bride.name[lang]}
              <span className="block text-2xl italic text-[#e2c885] sm:text-4xl">
                &amp;
              </span>
              {WEDDING.groom.name[lang]}
            </h1>
            <span className="gold-rule" aria-hidden="true" />
            <p className="whitespace-pre-line text-sm tracking-[0.12em] text-[#faf3e3] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] sm:text-base">
              {WEDDING.dateMeta[lang]}
            </p>
            <div className="sm:pt-4">
              <button
                type="button"
                onClick={() => scrollToChapter("ch-subhalekha")}
                className="inline-flex min-h-[44px] flex-col items-center gap-1.5 px-4 py-2 text-xs uppercase tracking-[0.22em] text-[#e2c885] hover:text-[#f5e2a8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
              >
                <span>{lang === "en" ? "Scroll" : "క్రిందికి స్క్రోల్ చేయండి"}</span>
                <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* II · SUBHALEKHA (BRIDE SIDE FIRST) */}
        <section
          id="ch-subhalekha"
          className="flex min-h-svh items-center justify-center px-4 py-20 sm:px-6"
        >
          <article className="temple-card w-full max-w-2xl rounded-2xl px-6 py-10 text-center sm:px-12 sm:py-14">
            <p className="text-xs uppercase tracking-[0.24em] text-[#e2c885]">
              {WEDDING.invocation[lang]}
            </p>

            {lang === "te" && (
              <p className="mt-4 text-sm leading-relaxed text-[#f5e2a8]">
                {WEDDING.slokamTe[0]}
                <br />
                {WEDDING.slokamTe[1]}
              </p>
            )}

            <span className="gold-rule my-6" aria-hidden="true" />

            <h2 className="text-2xl font-normal tracking-wide text-[#fff9ec] sm:text-3xl">
              {WEDDING.bride.parents[lang]}
            </h2>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#e2c885]">
              {WEDDING.bride.hometown[lang]}
            </p>

            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[#faf3e3]/90">
              {WEDDING.bride.relation[lang]}
            </p>

            <div className="my-8 space-y-2">
              <p className="text-xs uppercase tracking-[0.22em] text-[#e2c885]">
                <abbr
                  title={WEDDING.bride.roleGloss[lang]}
                  className="cursor-help underline decoration-[#e2c885]/50 decoration-dotted underline-offset-4"
                >
                  {WEDDING.bride.role[lang]}
                </abbr>
                <span className="mx-auto mt-1 block max-w-xs text-xs normal-case tracking-normal text-[#faf3e3]/70 sm:hidden">
                  {WEDDING.bride.roleGloss[lang]}
                </span>
              </p>
              <p className="font-script text-5xl text-[#fff9ec] sm:text-6xl">
                {WEDDING.bride.name[lang]}
              </p>
              <p className="py-1 text-lg italic text-[#e2c885]">
                {lang === "en" ? "with" : "—"}
              </p>
              <p className="text-xs uppercase tracking-[0.22em] text-[#e2c885]">
                <abbr
                  title={WEDDING.groom.roleGloss[lang]}
                  className="cursor-help underline decoration-[#e2c885]/50 decoration-dotted underline-offset-4"
                >
                  {WEDDING.groom.role[lang]}
                </abbr>
                <span className="mx-auto mt-1 block max-w-xs text-xs normal-case tracking-normal text-[#faf3e3]/70 sm:hidden">
                  {WEDDING.groom.roleGloss[lang]}
                </span>
              </p>
              <p className="font-script text-5xl text-[#fff9ec] sm:text-6xl">
                {WEDDING.groom.name[lang]}
              </p>
              <p className="mx-auto max-w-md pt-2 text-sm leading-relaxed text-[#faf3e3]/90">
                {WEDDING.groom.parents[lang]}
                <br />
                <span className="text-xs text-[#faf3e3]/80">
                  ({WEDDING.groom.grandparents[lang]})
                </span>
              </p>
            </div>

            <span className="gold-rule my-6" aria-hidden="true" />

            <p className="mx-auto max-w-lg text-sm leading-relaxed text-[#faf3e3]/95 sm:text-base">
              {WEDDING.panchangam[lang]}
            </p>
            <p className="mt-3 text-base font-medium tracking-wide text-[#f5e2a8]">
              {lang === "en"
                ? `at ${WEDDING.venue.name.en}, ${WEDDING.venue.place.en}`
                : `${WEDDING.venue.name.te}, ${WEDDING.venue.place.te} నందు`}
            </p>
          </article>
        </section>

        {/* III · SUMUHURTHAM */}
        <section
          id="ch-muhurtham"
          className="flex min-h-svh items-center justify-center px-4 py-20 sm:px-6"
        >
          <div className="temple-card w-full max-w-3xl rounded-2xl px-6 py-10 text-center sm:px-10 sm:py-14">
            <svg
              className="mx-auto mb-4 h-16 w-64"
              viewBox="0 0 320 120"
              aria-hidden="true"
            >
              <path
                d="M6 60 C 40 60, 60 60, 82 60 C 92 60, 88 40, 100 40 C 114 40, 112 64, 98 64 C 88 64, 92 50, 102 50 C 110 50, 108 60, 118 60 C 126 60, 130 60, 142 60 C 152 60, 148 40, 160 40 C 174 40, 172 64, 158 64 C 148 64, 152 50, 162 50 C 170 50, 168 60, 178 60 C 186 60, 190 60, 202 60 C 212 60, 208 40, 220 40 C 234 40, 232 64, 218 64 C 208 64, 212 50, 222 50 C 230 50, 228 60, 238 60 C 250 60, 280 60, 314 60"
                fill="none"
                stroke="#e2c885"
                strokeWidth="2.4"
              />
              <circle cx="101" cy="52" r="3.8" fill="#f5e2a8" />
              <circle cx="161" cy="52" r="3.8" fill="#f5e2a8" />
              <circle cx="221" cy="52" r="3.8" fill="#f5e2a8" />
              <path d="M160 66 l -7 9 l 7 11 l 7 -11 z" fill="#e2c885" />
            </svg>

            <h2 className="text-xs uppercase tracking-[0.28em] text-[#e2c885]">
              {lang === "en" ? "Sumuhurtham" : "సుముహూర్తం"}
            </h2>
            <p className="mt-2 text-5xl font-light tracking-wider text-[#fff9ec] sm:text-6xl">
              {WEDDING.muhurtham.timeDisplay}
              <span className="ml-1.5 text-xl uppercase text-[#e2c885]">
                {WEDDING.muhurtham.ampm}
              </span>
            </p>
            <p className="mt-2 text-base font-medium text-[#f5e2a8]">
              {WEDDING.muhurtham.when[lang]}
            </p>
            <p className="mt-1 text-sm tracking-wide text-[#faf3e3]/90">
              {WEDDING.muhurtham.nakshatram[lang]}
            </p>
            <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-[#faf3e3]/85">
              {WEDDING.muhurtham.ritualNote[lang]}
            </p>

            {/* 5-wick Kuthuvilakku medallions — always show real values (no ··· flash) */}
            <div className="mt-8">
              <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[#faf3e3]/85">
                {lang === "en"
                  ? "Tap each wick to light the Kuthuvilakku"
                  : "కుత్తువిళక్కు వత్తులను వెలిగించడానికి తాకండి"}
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
                      aria-pressed={isLit}
                      className={`flex min-h-[84px] flex-col items-center justify-center rounded-xl border p-3 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8] ${
                        isLit
                          ? "border-[#e2c885] bg-[#e2c885]/20 text-[#fff9ec]"
                          : "border-[#e2c885]/35 bg-[#070d1f]/75 text-[#faf3e3]/85 hover:border-[#e2c885]/70"
                      }`}
                    >
                      <Flame
                        aria-hidden="true"
                        className={`mb-1.5 h-5 w-5 ${
                          isLit ? "text-[#ffaa33]" : "text-[#e2c885]/55"
                        }`}
                      />
                      <span className="text-xs sm:text-[11px] uppercase tracking-[0.14em] text-[#e2c885]">
                        {m.label[lang]}
                      </span>
                      <span className="mt-0.5 text-sm font-medium">
                        {m.value[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <span className="gold-rule my-7" aria-hidden="true" />

            {/* Countdown (skeleton before hydration, no 00 flash) */}
            <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[#e2c885]">
              {lang === "en"
                ? "Countdown to Sat 19 Dec 2026, 3:44 AM IST"
                : "శనివారం 19 డిసెంబర్ 2026, తె॥ 3:44 కు కౌంట్‌డౌన్"}
            </p>
            <div className="grid grid-cols-4 gap-2 sm:mx-auto sm:max-w-md">
              {[
                { val: countdown?.days ?? 0, en: "Days", te: "రోజులు" },
                { val: countdown?.hours ?? 0, en: "Hours", te: "గంటలు" },
                { val: countdown?.minutes ?? 0, en: "Mins", te: "నిమిషాలు" },
                { val: countdown?.seconds ?? 0, en: "Secs", te: "సెకన్లు" },
              ].map((item) => (
                <div
                  key={item.en}
                  className="rounded-xl border border-[#e2c885]/30 bg-[#070d1f]/75 py-3"
                >
                  {countdown ? (
                    <p className="text-2xl font-light text-[#fff9ec] sm:text-3xl">
                      {String(item.val).padStart(2, "0")}
                    </p>
                  ) : (
                    <div
                      className="mx-auto my-1.5 h-7 w-10 animate-pulse rounded bg-[#e2c885]/20"
                      aria-hidden="true"
                    />
                  )}
                  <p className="text-xs sm:text-[11px] uppercase tracking-[0.16em] text-[#e2c885]">
                    {lang === "en" ? item.en : item.te}
                  </p>
                </div>
              ))}
            </div>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[#faf3e3]/85">
              {WEDDING.muhurtham.skyNote[lang]}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={WEDDING.venue.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#e2c885]/60 bg-[#e2c885]/15 px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-[#f5e2a8] transition hover:bg-[#e2c885] hover:text-[#070d1f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                {lang === "en" ? "Google Calendar" : "గూగుల్ క్యాలెండర్"}
              </a>
              <button
                type="button"
                onClick={downloadIcs}
                className="min-h-[44px] rounded-full border border-[#e2c885]/45 px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-[#faf3e3] transition hover:border-[#e2c885] hover:text-[#f5e2a8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
              >
                {lang === "en" ? "Download .ics" : ".ics డౌన్‌లోడ్"}
              </button>
            </div>
          </div>
        </section>

        {/* IV · THE PROGRAMME (GROUPED BY MORNING / EVENING / NIGHT) */}
        <section
          id="ch-programme"
          className="mx-auto max-w-5xl px-4 py-24 sm:px-6"
        >
          <header className="mb-12 text-center">
            <p className="text-xs uppercase tracking-[0.28em] text-[#e2c885]">
              {lang === "en" ? "The programme" : "వేడుకల క్రమం"}
            </p>
            <h2 className="mt-2 text-3xl font-light text-[#fff9ec] sm:text-5xl">
              {lang === "en"
                ? "18–19 December 2026"
                : "18–19 డిసెంబర్ 2026"}
            </h2>
            <p className="mt-2 text-sm tracking-wide text-[#faf3e3]/85">
              {WEDDING.venue.name[lang]}, {WEDDING.venue.place[lang]}
            </p>
          </header>

          <div className="space-y-12">
            {PROGRAMME_GROUPS.map((group) => {
              const groupEvents = WEDDING.programme.filter(
                (ev) => ev.period === group.period
              );
              return (
                <div key={group.period}>
                  <div className="mb-5 border-b border-[#e2c885]/30 pb-3">
                    <h3 className="text-2xl font-light text-[#f5e2a8]">
                      {group.label[lang]}
                    </h3>
                    <p className="text-xs tracking-wide text-[#faf3e3]/80">
                      {group.dateNote[lang]}
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {groupEvents.map((ev) => {
                      const isExpanded = !!expandedEvents[ev.id];
                      return (
                        <div
                          key={ev.id}
                          className={`temple-card flex flex-col justify-between rounded-2xl p-6 ${
                            ev.isMuhurtham ? "border-[#e2c885]/80 sm:col-span-2 lg:col-span-3" : ""
                          }`}
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#e2c885]">
                                {lang === "en" ? ev.timeEn : ev.timeTe}
                              </span>
                              <span className="rounded-full border border-[#e2c885]/40 bg-[#070d1f]/80 px-2.5 py-0.5 text-xs sm:text-[11px] text-[#f5e2a8]">
                                {ev.venueShort[lang]}
                              </span>
                            </div>
                            <h4 className="mt-3 text-2xl font-normal text-[#fff9ec]">
                              {ev.title[lang]}
                            </h4>
                            <p className="mt-2 text-sm leading-relaxed text-[#faf3e3]/90">
                              {ev.description[lang]}
                            </p>
                            {ev.overlapNote && (
                              <p className="mt-2 text-xs italic text-[#e2c885]">
                                {ev.overlapNote[lang]}
                              </p>
                            )}
                          </div>

                          <div className="mt-5 border-t border-[#e2c885]/25 pt-3">
                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              onClick={() =>
                                setExpandedEvents((prev) => ({
                                  ...prev,
                                  [ev.id]: !prev[ev.id],
                                }))
                              }
                              className="flex min-h-[44px] w-full items-center justify-between text-xs uppercase tracking-[0.16em] text-[#f5e2a8] hover:text-[#fff9ec] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
                            >
                              <span>
                                {lang === "en"
                                  ? "Venue, attire & map"
                                  : "వేదిక, వస్త్రధారణ & మ్యాప్"}
                              </span>
                              {isExpanded ? (
                                <ChevronUp className="h-4 w-4" aria-hidden="true" />
                              ) : (
                                <ChevronDown className="h-4 w-4" aria-hidden="true" />
                              )}
                            </button>

                            {isExpanded && (
                              <div className="mt-3 space-y-3 border-t border-[#e2c885]/15 pt-3 text-sm">
                                <div>
                                  <p className="text-xs sm:text-[11px] uppercase tracking-[0.14em] text-[#e2c885]">
                                    {lang === "en" ? "Venue" : "వేదిక"}
                                  </p>
                                  <p className="text-[#fff9ec]">{ev.venue[lang]}</p>
                                </div>
                                <div>
                                  <p className="text-xs sm:text-[11px] uppercase tracking-[0.14em] text-[#e2c885]">
                                    {lang === "en" ? "Suggested Attire" : "వస్త్రధారణ"}
                                  </p>
                                  <p className="text-[#fff9ec]">{ev.dressCode[lang]}</p>
                                </div>
                                <div className="flex items-center justify-between pt-1">
                                  <div className="flex items-center gap-2">
                                    {ev.swatches.map((sw) => (
                                      <span
                                        key={sw.name}
                                        title={sw.name}
                                        className="h-5 w-5 rounded-full border border-white/30"
                                        style={{ backgroundColor: sw.hex }}
                                      >
                                        <span className="sr-only">{sw.name}</span>
                                      </span>
                                    ))}
                                  </div>
                                  <a
                                    href={ev.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-[44px] items-center gap-1 text-xs uppercase tracking-[0.14em] text-[#f5e2a8] underline underline-offset-4 hover:text-[#fff9ec]"
                                  >
                                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                                    {lang === "en" ? "Map ↗" : "మ్యాప్ ↗"}
                                  </a>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* V · GALLERY & SACRED PROMISE */}
        <section
          id="ch-promise"
          className="mx-auto max-w-5xl px-4 py-24 sm:px-6"
        >
          <header className="mb-10 text-center">
            <p className="text-xs uppercase tracking-[0.28em] text-[#e2c885]">
              {lang === "en" ? "A sacred promise" : "పవిత్ర వాగ్దానం"}
            </p>
            <h2 className="mt-2 text-2xl font-light italic text-[#fff9ec] sm:text-4xl">
              {lang === "en"
                ? "Two hearts, one promise — for all the lifetimes."
                : "మూడు ముళ్ళ బంధం · ఏడడుగుల అనుబంధం"}
            </h2>
          </header>

          <div className="-mx-4 mb-10 sm:-mx-6">
            <PhotoSlider
              photos={GALLERY_PHOTOS}
              lang={lang}
              blurDataURL={BLUR_DATA_URL}
              onOpen={setLightboxIdx}
            />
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
                  <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#e2c885]">
                    0{i + 1}
                  </p>
                  <h3 className="mt-1 text-xl text-[#fff9ec]">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#faf3e3]/85">
                    {item.caption[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* VI · AKSHINTALU */}
        <section
          id="ch-akshintalu"
          className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6"
        >
          <p className="text-xs uppercase tracking-[0.28em] text-[#e2c885]">
            {lang === "en" ? "Akshintalu" : "అక్షింతలు"}
          </p>
          <h2 className="mt-2 mb-8 text-3xl font-light text-[#fff9ec] sm:text-5xl">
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

        {/* VII · VENUE, TRAVEL & CORDIAL CLOSING */}
        <section
          id="ch-venue"
          className="mx-auto max-w-4xl px-4 pb-24 pt-12 text-center sm:px-6"
        >
          <div className="temple-card rounded-2xl px-6 py-10 sm:px-12 sm:py-14">
            <p className="text-xs uppercase tracking-[0.28em] text-[#e2c885]">
              {lang === "en" ? "The venue" : "కళ్యాణవేదిక"}
            </p>
            <h2 className="mt-2 text-3xl font-light text-[#fff9ec] sm:text-5xl">
              {WEDDING.venue.name[lang]}
            </h2>
            <p className="mt-1 text-base text-[#f5e2a8]">
              {WEDDING.venue.place[lang]}
            </p>

            <div className="mt-8 overflow-hidden rounded-xl border border-[#e2c885]/35">
              <iframe
                title={lang === "en" ? "Map to Hari Convention Hall, Nimmada Junction" : "హరి కన్వెన్షన్స్, నిమ్మాడ జంక్షన్ మ్యాప్"}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={WEDDING.venue.embedUrl}
                className="h-64 w-full border-0 sm:h-80"
              />
            </div>

            <p className="mx-auto mt-4 max-w-xl text-sm text-[#faf3e3]/90">
              {WEDDING.venue.fullAddress[lang]}
            </p>

            <nav
              aria-label={lang === "en" ? "Venue actions" : "వేదిక చర్యలు"}
              className="mt-6 flex flex-wrap items-center justify-center gap-3"
            >
              <a
                href={WEDDING.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#e2c885] bg-[#e2c885]/20 px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-[#fff9ec] transition hover:bg-[#e2c885] hover:text-[#070d1f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {lang === "en" ? "Get directions ↗" : "దారి చూడండి ↗"}
              </a>
              <a
                href={WEDDING.venue.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#e2c885]/45 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#f5e2a8] transition hover:border-[#e2c885] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                {lang === "en" ? "Add to calendar ↗" : "క్యాలెండర్‌కు జోడించండి ↗"}
              </a>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#e2c885]/45 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#f5e2a8] transition hover:border-[#e2c885] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                {lang === "en" ? "Share" : "షేర్"}
              </button>
            </nav>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {WEDDING.contacts.map((c) => (
                <a
                  key={c.phoneHref}
                  href={c.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#e2c885]/45 bg-[#070d1f]/80 px-5 py-2.5 text-xs tracking-wider text-[#f5e2a8] transition hover:border-[#e2c885] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {c.label[lang]}: {c.phoneDisplay}
                  </span>
                </a>
              ))}
            </div>

            <span className="gold-rule my-10" aria-hidden="true" />

            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.26em] text-[#e2c885]">
                {lang === "en" ? "Yours cordially" : "భవదీయులు"}
              </p>
              <p className="text-2xl font-normal text-[#fff9ec]">
                {WEDDING.cordial.hosts[lang]}
              </p>
              <p className="text-sm text-[#faf3e3]/85">
                {WEDDING.cordial.address[lang]}
              </p>
              <p className="pt-1 text-sm italic text-[#f5e2a8]">
                {WEDDING.cordial.compliments[lang]}
              </p>
            </div>

            <blockquote className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-[#faf3e3]/90 sm:text-base">
              {WEDDING.cordial.closingQuote[lang]}
            </blockquote>

            {lang === "te" && (
              <p className="mt-6 text-base leading-relaxed text-[#f5e2a8]">
                {WEDDING.cordial.kanukaTe[0]}
                <br />
                {WEDDING.cordial.kanukaTe[1]}
                <br />
                {WEDDING.cordial.kanukaTe[2]}
              </p>
            )}

            <footer className="mt-10 flex flex-col items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#e2c885]/65 bg-[#e2c885]/15 text-lg tracking-widest text-[#f5e2a8]">
                {WEDDING.monogram}
              </div>
              <p className="text-xs tracking-[0.14em] text-[#faf3e3]/85">
                {WEDDING.cordial.colophon[lang]}
              </p>
              <button
                type="button"
                onClick={() => scrollToChapter("ch-portrait")}
                className="min-h-[44px] px-4 text-xs uppercase tracking-[0.2em] text-[#e2c885] hover:text-[#f5e2a8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
              >
                {lang === "en" ? "↑ Return to top" : "↑ పైకి వెళ్ళండి"}
              </button>
            </footer>
          </div>
        </section>
      </main>

      {/* ==================== GALLERY LIGHTBOX ==================== */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === "en" ? "Couple portrait" : "వధూవరుల చిత్రం"}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040814]/94 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label={lang === "en" ? "Close" : "మూసివేయండి"}
            className="absolute right-4 top-4 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#e2c885]/55 bg-[#070d1f]/90 text-[#f5e2a8] hover:border-[#e2c885] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          {GALLERY_PHOTOS.length > 1 && (<button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(
                (lightboxIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
              );
            }}
            aria-label={lang === "en" ? "Previous photo" : "మునుపటి చిత్రం"}
            className="absolute left-3 z-10 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#e2c885]/55 bg-[#070d1f]/90 text-[#f5e2a8] hover:border-[#e2c885] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8] sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>)}
          <figure
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85dvh] max-w-3xl flex-col items-center gap-3"
          >
            <div className="relative h-[72dvh] w-[88vw] max-w-3xl">
              <Image
                src={GALLERY_PHOTOS[lightboxIdx].src}
                alt={GALLERY_PHOTOS[lightboxIdx].alt[lang]}
                fill
                sizes="90vw"
                className="rounded-xl border border-[#e2c885]/50 object-contain shadow-2xl"
              />
            </div>
            <figcaption className="text-sm tracking-wider text-[#f5e2a8]">
              {GALLERY_PHOTOS[lightboxIdx].title[lang]}
            </figcaption>
          </figure>
          {GALLERY_PHOTOS.length > 1 && (<button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % GALLERY_PHOTOS.length);
            }}
            aria-label={lang === "en" ? "Next photo" : "తదుపరి చిత్రం"}
            className="absolute right-3 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#e2c885]/55 bg-[#070d1f]/90 text-[#f5e2a8] hover:border-[#e2c885] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8] sm:right-6"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>)}
        </div>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[calc(env(safe-area-inset-bottom)+1.5rem)] w-max max-w-[90vw] left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#e2c885]/60 bg-[#070d1f]/95 px-5 py-2 text-xs tracking-wider text-[#f5e2a8] shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
