"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery } from "@/lib/site";

export function Gallery() {
  const dlg = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);

  const go = (i: number, behavior: ScrollBehavior = "smooth") => {
    const s = strip.current;
    if (!s) return;
    const n = (i + gallery.length) % gallery.length;
    s.scrollTo({ left: n * s.clientWidth, behavior });
  };
  const show = (i: number) => {
    dlg.current?.showModal();
    setAt(i);
    go(i, "instant");
  };

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {gallery.map((g, i) => (
          <li key={g.src} className="first:col-span-2 lg:first:row-span-2">
            <button type="button" onClick={() => show(i)} className="group relative block aspect-[3/4] size-full overflow-hidden bg-charcoal" aria-label={`Open photo: ${g.caption}`}>
              <Image src={g.src} fill alt={g.alt} sizes={i === 0 ? "(min-width:1024px) 40rem, 100vw" : "(min-width:1024px) 20rem, 50vw"} className="object-cover [@media(hover:hover)]:grayscale transition duration-500 group-hover:grayscale-0 group-focus-visible:grayscale-0" />
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dlg} aria-label="Photo viewer" className="m-0 h-dvh w-screen bg-obsidian/95 backdrop:bg-black"
        onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(at + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(at - 1); } }}>
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-5 py-3">
            <p aria-live="polite">{gallery[at].caption} <span className="ml-2 text-steel-lit tabular-nums">{at + 1} of {gallery.length}</span></p>
            <button type="button" onClick={() => dlg.current?.close()} className="grid size-11 place-items-center" aria-label="Close photo"><X /></button>
          </div>
          <div ref={strip} tabIndex={-1} onScroll={(e) => setAt(Math.min(gallery.length - 1, Math.round(e.currentTarget.scrollLeft / Math.max(1, e.currentTarget.clientWidth))))}
            className="flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none]">
            {gallery.map((g) => (
              <div key={g.src} className="relative h-full w-full shrink-0 snap-center">
                <Image src={g.src} alt={g.alt} fill sizes="100vw" className="object-contain" />
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-4 py-3">
            <button type="button" onClick={() => go(at - 1)} className="grid size-12 place-items-center border border-gunmetal hover:border-silver" aria-label="Previous photo"><ChevronLeft /></button>
            <button type="button" onClick={() => go(at + 1)} className="grid size-12 place-items-center border border-gunmetal hover:border-silver" aria-label="Next photo"><ChevronRight /></button>
          </div>
        </div>
      </dialog>
    </>
  );
}
