"use client";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { burst, shards } from "@/lib/burst";
import { site } from "@/lib/site";

const ease = [0.12, 0.8, 0.2, 1] as const;

function Shard({ s, mx, my, scroll, still }: { s: (typeof shards)[number]; mx: MotionValue<number>; my: MotionValue<number>; scroll: MotionValue<number>; still: boolean }) {
  // Bigger pieces are nearer, so they drift further with the pointer and scroll.
  const dx = (s.x - 800) / 640, dy = (s.y - 450) / 310;
  const x = useTransform([mx, scroll], ([m, p]: number[]) => (still ? 0 : m * 34 * s.z + dx * p * 420 * s.z));
  const y = useTransform([my, scroll], ([m, p]: number[]) => (still ? 0 : m * 26 * s.z + dy * p * 320 * s.z));
  return (
    <g transform={`translate(${s.x} ${s.y})`}>
      <motion.g style={{ x, y }}>
        <motion.g
          initial={still ? false : { x: (800 - s.x) * 0.8, y: (450 - s.y) * 0.8, rotate: s.r, opacity: 0 }}
          animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
          transition={{ duration: 1.3, delay: 0.25, ease }}
        >
          <path d={s.body} fill="#080808" />
          <path d={s.facet} fill="#F5F5F5" />
        </motion.g>
      </motion.g>
    </g>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion() ?? false;
  const px = useMotionValue(0), py = useMotionValue(0);
  const mx = useSpring(px, { stiffness: 60, damping: 18 }), my = useSpring(py, { stiffness: 60, damping: 18 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  return (
    <section
      ref={ref}
      className="wall relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden md:min-h-svh"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        px.set((e.clientX / window.innerWidth - 0.5) * 2);
        py.set((e.clientY / window.innerHeight - 0.5) * 2);
      }}
    >
      <div className="relative flex flex-1 items-center justify-center pt-20">
        <svg viewBox="-140 -60 1880 1020" className="h-auto w-[165vw] overflow-visible max-w-none shrink-0 md:w-[min(104vw,120svh)]" role="img" aria-label="D’s Cutz, haircuts and shaves: the shop logo bursting through a grey wall">
          <motion.g initial={still ? false : { scale: 0.35, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.7, ease }} style={{ transformOrigin: "800px 450px" }}>
            <path d={burst} fill="#707070" transform="translate(-5 -7)" />
            <path d={burst} fill="#080808" />
            <image href="/img/logo.svg" x="280" y="230" width="1040" height="438" />
          </motion.g>
          {shards.map((s, i) => <Shard key={i} s={s} mx={mx} my={my} scroll={scrollYProgress} still={still} />)}
        </svg>
      </div>

      <div className="wrap relative grid items-end gap-6 pb-12 md:grid-cols-[1.35fr_1fr] md:gap-12 md:pb-14">
        <h1 className="text-[clamp(2.75rem,6.4vw,5.75rem)] leading-[.95]">Precision cuts.<br />Timeless style.</h1>
        <div>
          <p className="max-w-md text-lg leading-snug">{site.tagline}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={site.booking} target="_blank" rel="noopener" className="btn bg-chrome text-obsidian hover:bg-white">Book your appointment</a>
            <a href="#services" className="btn border border-chrome bg-obsidian/40 hover:bg-obsidian">See services</a>
          </div>
        </div>
      </div>
      <div className="strip relative" />
    </section>
  );
}
