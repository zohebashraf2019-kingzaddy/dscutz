"use client";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "./cart";
import { Qty } from "./qty";
import { caps, findProduct, money, oilIngredients } from "@/lib/products";

function Buy({ slug, name }: { slug: string; name: string }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  return (
    <div className="mt-8 flex flex-wrap items-center gap-4">
      <Qty value={qty} onChange={setQty} label={name} />
      <button type="button" className="btn btn-silver grow sm:grow-0 sm:px-10" onClick={() => { add(slug, qty); setQty(1); }}>Add to cart</button>
    </div>
  );
}

export function CapStage({ start = caps[0].slug, as: H = "h2" }: { start?: string; as?: "h1" | "h2" }) {
  const [slug, setSlug] = useState(start);
  const cap = findProduct(slug)!;
  return (
    <section aria-label="D’s Cutz Cap" className="grid lg:grid-cols-[1.5fr_1fr]">
      <div className="relative aspect-[3/2] bg-silver lg:aspect-auto lg:min-h-[38rem]">
        {caps.map((c) => (
          <Image key={c.slug} src={c.image} alt={c.slug === slug ? c.alt : ""} aria-hidden={c.slug !== slug} fill priority={c.slug === start}
            sizes="(min-width:1024px) 60vw, 100vw" className={`on-silver object-contain p-[5%] ${c.slug === slug ? "" : "invisible"}`} />
        ))}
      </div>
      <div className="flex flex-col justify-center bg-charcoal px-5 py-10 sm:px-10 lg:px-14">
        <H className="text-5xl xl:text-6xl">D’s Cutz Cap</H>
        <p className="mt-3 font-display text-4xl text-silver tabular-nums">{money(cap.price)}</p>
        <p className="mt-5 max-w-md">Six panels, curved brim, with the razors and comb from the shop wall embroidered across the front.</p>
        <fieldset className="mt-7">
          <legend className="mb-3">Color: <strong>{cap.color!.label}</strong></legend>
          <div className="flex gap-3">
            {caps.map((c) => (
              <label key={c.slug} className="relative size-12 cursor-pointer border-2 border-gunmetal p-1 has-checked:border-chrome has-focus-visible:outline-2 has-focus-visible:outline-offset-3">
                <input type="radio" name="cap-color" value={c.slug} checked={c.slug === slug} onChange={() => setSlug(c.slug)} className="absolute inset-0 cursor-pointer opacity-0" aria-label={c.color!.label} />
                <span className="block size-full" style={{ background: c.color!.hex }} />
              </label>
            ))}
          </div>
        </fieldset>
        <Buy slug={slug} name={cap.name} />
      </div>
    </section>
  );
}

export function OilStage({ as: H = "h2" }: { as?: "h1" | "h2" }) {
  const oil = findProduct("beard-oil")!;
  return (
    <section aria-label={oil.name} className="grid lg:grid-cols-[1.2fr_1fr]">
      <div className="flex flex-col justify-center px-5 py-12 sm:px-10 lg:px-[max(3.5rem,calc((100vw-80rem)/2))] lg:pr-14 max-lg:order-last">
        <H className="text-5xl xl:text-6xl">D’s Cutz Beard Oil</H>
        <p className="mt-3 font-display text-4xl text-silver tabular-nums">{money(oil.price)}</p>
        <p className="mt-5 max-w-md">Nine oils in a 2 oz dropper bottle. Work a few drops through your beard, down to the skin.</p>
        <h3 className="mt-8 text-2xl">What’s in it</h3>
        <ul className="mt-3 grid max-w-md grid-cols-2 border-t border-gunmetal sm:grid-cols-3">
          {oilIngredients.map((i) => <li key={i} className="border-b border-gunmetal py-2 text-silver">{i}</li>)}
        </ul>
        <p className="mt-4 max-w-md text-sm text-steel-lit">Contains almond oil. Check the full list if you have a nut allergy or sensitive skin.</p>
        <Buy slug={oil.slug} name={oil.name} />
      </div>
      <div className="relative aspect-[2/3] lg:aspect-auto lg:min-h-[56rem]">
        <Image src={oil.image} alt={oil.alt} fill priority={H === "h1"} sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[50%_45%]" />
      </div>
    </section>
  );
}
