"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { Lang, WEDDING } from "@/data/wedding";

const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAiIGhlaWdodD0iNyIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAiIGhlaWdodD0iNyIgZmlsbD0iIzE0MWMzOCIvPjwvc3ZnPg==";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  life: number;
}

interface AkshintaluBoxProps {
  lang: Lang;
  onBlessing: () => void;
  totalBlessings: number;
}

export default function AkshintaluBox({
  lang,
  onBlessing,
  totalBlessings,
}: AkshintaluBoxProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const holdingRef = useRef(false);
  const [blessed, setBlessed] = useState(false);

  const spawnBurst = useCallback(
    (clientX?: number, clientY?: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const originX =
        clientX !== undefined ? clientX - rect.left : rect.width / 2;
      const originY =
        clientY !== undefined ? clientY - rect.top : rect.height * 0.3;

      const colors = ["#f2c14e", "#e6a817", "#d9534f", "#f9e39c", "#f07d1e"];
      for (let i = 0; i < 22; i++) {
        particlesRef.current.push({
          x: originX + (Math.random() - 0.5) * 44,
          y: originY + (Math.random() - 0.5) * 24,
          vx: (Math.random() - 0.5) * 2.4,
          vy: 1.2 + Math.random() * 2.5,
          size: 3 + Math.random() * 4,
          color: colors[i % colors.length],
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.14,
          life: 1,
        });
      }
      setBlessed(true);
      onBlessing();
    },
    [onBlessing]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      if (holdingRef.current && Math.random() < 0.45) {
        const colors = ["#f2c14e", "#e6a817", "#d9534f", "#f9e39c"];
        particlesRef.current.push({
          x: rect.width * (0.2 + Math.random() * 0.6),
          y: 12,
          vx: (Math.random() - 0.5) * 1.4,
          vy: 1.5 + Math.random() * 2.2,
          size: 3 + Math.random() * 4,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.12,
          life: 1,
        });
      }

      particlesRef.current = particlesRef.current.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03;
        p.rotation += p.vr;
        p.life -= 0.012;
        if (p.life <= 0 || p.y > rect.height + 16) return false;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return true;
      });
    };
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="mx-auto max-w-xl text-center">
      <div
        role="button"
        tabIndex={0}
        aria-label={
          lang === "en"
            ? "Touch and hold or press to shower Akshintalu blessings on Suchita and Pavan"
            : "సుచిత & పవన్ వారికి అక్షింతలు వేయడానికి తాకి పట్టుకోండి"
        }
        onPointerDown={(e) => {
          holdingRef.current = true;
          spawnBurst(e.clientX, e.clientY);
        }}
        onPointerUp={() => {
          holdingRef.current = false;
        }}
        onPointerLeave={() => {
          holdingRef.current = false;
        }}
        onPointerCancel={() => {
          holdingRef.current = false;
        }}
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            spawnBurst();
          }
        }}
        className="relative mx-auto flex w-full max-w-md cursor-pointer touch-manipulation select-none [-webkit-touch-callout:none] flex-col items-center overflow-hidden rounded-2xl border border-[#e2c885]/50 bg-[#090e20] shadow-2xl transition hover:border-[#f5e2a8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5e2a8]"
      >
        {/* Whole portrait, uncropped; names and button sit below it */}
        <div className="relative aspect-[2/3] w-full">
        <Image
          src="/images/couple-7132.jpg"
          alt={
            lang === "en"
              ? "Suchita and Pavan Kalyan smiling together beneath floral arches"
              : "పూల తోరణాల క్రింద నవ్వుతున్న సుచిత మరియు పవన్ కళ్యాణ్"
          }
          fill
          sizes="(max-width: 640px) 100vw, 448px"
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
          loading="lazy"
          className="pointer-events-none object-cover"
        />
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          aria-hidden="true"
        />
        </div>
        <div className="relative z-20 flex flex-col items-center gap-2.5 p-4">
          <p className="font-script text-3xl text-[#fff9ec] drop-shadow sm:text-4xl">
            {lang === "en"
              ? `${WEDDING.bride.name.en} & ${WEDDING.groom.name.en}`
              : `${WEDDING.bride.name.te} & ${WEDDING.groom.name.te}`}
          </p>
          <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#e2c885]/60 bg-[#070d1f]/85 px-5 py-2 text-xs uppercase tracking-[0.18em] text-[#f5e2a8] backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {lang === "en"
              ? "Tap or hold to shower Akshintalu"
              : "అక్షింతలు వేయడానికి తాకి పట్టుకోండి"}
          </span>
        </div>
      </div>

      <p
        aria-live="polite"
        className="mt-4 min-h-[1.5rem] text-sm tracking-wide text-[#f5e2a8]"
      >
        {blessed
          ? lang === "en"
            ? `Your blessings have reached Suchita & Pavan · ${totalBlessings} lamp${totalBlessings === 1 ? "" : "s"} lit on the temple tank`
            : `మీ ఆశీస్సులు సుచిత & పవన్ వారికి చేరాయి · ${totalBlessings} దీపాలు వెలిగాయి`
          : lang === "en"
            ? "Each blessing lights a floating oil lamp on the temple tank"
            : "ప్రతి ఆశీస్సు ఆలయ కోనేటిలో ఒక దీపాన్ని వెలిగిస్తుంది"}
      </p>
    </div>
  );
}
