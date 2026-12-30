"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "./cart";
import { Qty } from "./qty";
import { caps, findProduct, items, lineKey, money, oilIngredients, type Product } from "@/lib/products";

function Buy({ product }: { product: Product }) {
  const { slug, name, sizes } = product;
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState("");
  const [missing, setMissing] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (sizes && !size) return setMissing(true);
    add(lineKey(slug, size || undefined), qty);
    setQty(1);
  }

  return (
    <form onSubmit={submit} noValidate>
      {sizes && (
        <fieldset className="mt-6" aria-describedby={missing ? "size-error" : undefined}>
          <legend className="mb-3">Size{size && <>: <strong>{size}</strong></>}</legend>
          <div className="flex gap-3">
            {sizes.map((s) => (
              <label key={s} className="relative grid min-h-12 min-w-20 cursor-pointer place-items-center border border-steel px-4 has-checked:border-silver has-checked:bg-silver has-checked:text-obsidian has-focus-visible:outline-2 has-focus-visible:outline-offset-3">
                <input type="radio" name="cap-size" value={s} checked={size === s} onChange={() => { setSize(s); setMissing(false); }} className="absolute inset-0 cursor-pointer opacity-0" />
                {s}
              </label>
            ))}
          </div>
          {missing && <p id="size-error" role="alert" className="mt-3">Pick a size first.</p>}
        </fieldset>
      )}
    <div className="mt-8 flex flex-wrap items-center gap-4">
      <Qty value={qty} onChange={setQty} label={name} />
      <button className="btn btn-silver grow sm:grow-0 sm:px-10">Add to cart</button>
    </div>
    </form>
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
        <p className="mt-5 max-w-md">Flex fit, with the razors and comb from the shop wall embroidered across the front.</p>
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
        <Buy product={cap} />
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
        <Buy product={oil} />
      </div>
      <div className="relative aspect-[2/3] lg:aspect-auto lg:min-h-[56rem]">
        <Image src={oil.image} alt={oil.alt} fill priority={H === "h1"} sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[50%_45%]" />
      </div>
    </section>
  );
}

export function MoreItems() {
  return (
    <section aria-labelledby="more" className="bg-charcoal py-16 md:py-24">
      <div className="wrap">
        <h2 id="more" className="text-5xl xl:text-6xl">More from the shop</h2>
        <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <li key={p.slug} className="flex flex-col">
              <Link href={`/shop/${p.slug}`} className="group flex flex-1 flex-col">
                <span className="relative block aspect-[9/10] overflow-hidden bg-obsidian">
                  <Image src={p.image} alt={p.alt} fill sizes="(min-width:1024px) 25rem, (min-width:640px) 50vw, 100vw" className="object-cover" />
                </span>
                <span className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="text-3xl underline-offset-4 group-hover:underline">{p.name}</h3>
                  <span className="font-display text-3xl text-silver tabular-nums">{money(p.price)}</span>
                </span>
                <span className="mt-2 text-silver">{p.short}</span>
              </Link>
              <div className="-mt-3"><Buy product={p} /></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ItemStage({ slug }: { slug: string }) {
  const p = findProduct(slug)!;
  return (
    <section aria-label={p.name} className="wrap grid items-center gap-10 pb-20 md:grid-cols-[minmax(0,28rem)_1fr] md:gap-16">
      <Image src={p.image} width={p.w} height={p.h} alt={p.alt} priority sizes="(min-width:768px) 28rem, 100vw" className="h-auto w-full" />
      <div>
        <h1 className="text-5xl xl:text-6xl">{p.name}</h1>
        <p className="mt-3 font-display text-4xl text-silver tabular-nums">{money(p.price)}</p>
        <p className="mt-5 max-w-md">{p.short}</p>
        <Buy product={p} />
      </div>
    </section>
  );
}
