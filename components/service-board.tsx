"use client";
import { useState } from "react";
import { services, signature, site } from "@/lib/site";

export function ServiceBoard() {
  const [group, setGroup] = useState("All");
  const shown = group === "All" ? services : services.filter((s) => s.group === group);
  return (
    <div>
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Filter services">
        {["All", ...services.map((s) => s.group)].map((g) => (
          <button key={g} type="button" aria-pressed={g === group} onClick={() => setGroup(g)}
            className="min-h-11 shrink-0 border border-gunmetal px-4 text-silver hover:border-silver aria-pressed:border-silver aria-pressed:bg-silver aria-pressed:text-obsidian">{g}</button>
        ))}
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-12">
          {shown.map((s) => (
            <section key={s.group} aria-label={s.group}>
              <h3 className="mb-2 text-3xl text-silver">{s.group}</h3>
              <ul className="divide-y divide-gunmetal border-y border-gunmetal">
                {s.items.map((i) => (
                  <li key={i.name} className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-4 sm:grid-cols-[1fr_6rem_auto]">
                    <div>
                      <h4 className="text-lg font-semibold leading-snug">{i.name}</h4>
                      <p className="text-steel-lit">{i.about}</p>
                    </div>
                    <p className="text-right tabular-nums"><span className="sr-only">From </span><span className="font-display text-3xl">${i.price}</span><span className="block text-sm text-steel-lit">{i.minutes} min</span></p>
                    <a href={site.booking} target="_blank" rel="noopener" aria-label={`Book ${i.name}`} className="btn btn-line col-span-2 mt-2 min-h-11 px-5 sm:col-span-1 sm:mt-0">Book</a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <p className="text-steel-lit">Prices are starting prices and can change. <a href={site.booking} target="_blank" rel="noopener" className="link text-silver">Booksy</a> always has the latest prices and open times.</p>
        </div>

        <aside className="order-first self-start bg-silver p-8 text-obsidian lg:sticky lg:top-28 lg:order-none">
          <p className="font-display text-8xl leading-none">${signature.price}</p>
          <h3 className="mt-5 text-3xl leading-[1.05]">{signature.name}</h3>
          <p className="mt-4">{signature.about}</p>
          <p className="mt-2 font-semibold">{signature.minutes} minutes</p>
          <a href={site.booking} target="_blank" rel="noopener" className="btn mt-6 w-full bg-obsidian text-chrome hover:bg-charcoal">Book the full hour</a>
        </aside>
      </div>
    </div>
  );
}
