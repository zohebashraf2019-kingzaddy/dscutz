import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { FadeVideo } from "@/components/fade-video";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { Hours } from "@/components/hours";
import { JsonLd } from "@/components/json-ld";
import { ServiceBoard } from "@/components/service-board";
import { siteUrl } from "@/lib/env";
import { caps, findProduct, money } from "@/lib/products";
import { barbers, facts, hours, reviews, site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const ext = { target: "_blank", rel: "noopener" } as const;

export default function Home() {
  const oil = findProduct("beard-oil")!;
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "HairSalon", name: site.name, url: siteUrl, telephone: "+1-775-297-6886",
        image: `${siteUrl}/img/interior.jpg`, foundingDate: "2018-05", founder: { "@type": "Person", name: site.founder },
        address: { "@type": "PostalAddress", streetAddress: site.street, addressLocality: site.city, addressRegion: site.state, postalCode: site.zip, addressCountry: "US" },
        areaServed: ["Sparks, NV", "Reno, NV"], sameAs: [site.tiktok, site.booking.split("#")[0]], priceRange: "$$",
        openingHoursSpecification: hours.filter((h) => h.open).map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.day, opens: h.open, closes: h.close })),
      }} />
      <Hero />

      <section aria-label="At a glance">
        <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-[1fr_1fr_1fr_1.7fr]">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 text-steel-lit">{f.label}</dt>
              <dd className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-none text-silver">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="services" className="bg-charcoal py-20 md:py-28">
        <div className="wrap">
          <div className="mb-10 grid gap-4 md:grid-cols-[1.4fr_1fr] md:items-end">
            <h2 className="h-section">Services and prices</h2>
            <p className="text-silver">{site.bookingNote} Pick your service, your barber and your time.</p>
          </div>
          <ServiceBoard />
        </div>
      </section>

      <section id="story" className="py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Image src="/img/interior.jpg" width={1284} height={1526} alt="Waiting area at D’s Cutz with the logo mural bursting through a grey wall and light strips along the floor" sizes="(min-width:1024px) 32rem, 100vw" className="h-auto w-full" />
          </div>
          <div className="lg:col-span-7 lg:pt-6">
            <h2 className="h-section">Built on passion. Defined by precision.</h2>
            <div className="mt-8 grid gap-10 md:grid-cols-[1.25fr_1fr]">
              <div className="space-y-5">
                <p>Derrick Smith opened D’s Cutz in May 2018, turning a lifelong passion for barbering into a shop of his own. That same year it was named best barbershop in Reno.</p>
                <p>It’s an old school barbershop at heart. A good cut matters, and so does the time you spend in the chair. Families are welcome, kids five and up get their own spot on the menu, and we ask everyone to keep the language respectful.</p>
                <p>There are drinks while you wait, a restroom, parking outside and wheelchair access.</p>
                <a href={site.booking} {...ext} className="btn btn-silver mt-2">Book with the team</a>
              </div>
              <figure>
                <FadeVideo />
                <figcaption className="mt-2 text-sm text-steel-lit">A fade from start to finish. More on <a href={site.tiktok} {...ext} className="link">TikTok</a>.</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section id="barbers" className="wall">
        <div className="strip" />
        <div className="wrap py-20 md:py-28">
          <h2 className="h-section">Meet the barbers</h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {barbers.map((b) => (
              <li key={b.name} className="flex flex-col bg-obsidian p-8 md:p-10">
                <h3 className="text-5xl md:text-6xl">{b.name}</h3>
                <p className="mt-2 text-steel-lit">{b.role}</p>
                <p className="mt-6 max-w-md flex-1">{b.bio}</p>
                <a href={b.booking} {...ext} className="btn btn-line mt-8 self-start">Book with {b.name.split(" ")[0]}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="gallery" className="py-20 md:py-28">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="h-section">From the chair</h2>
            <a href={site.tiktok} {...ext} className="link py-2">See more on TikTok</a>
          </div>
          <Gallery />
        </div>
      </section>

      <section aria-labelledby="shop-title" className="bg-silver text-obsidian">
        <div className="wrap grid items-center gap-8 py-16 md:grid-cols-[1fr_1.4fr] md:py-20">
          <div>
            <h2 id="shop-title" className="h-section">Elevate your everyday grooming</h2>
            <p className="mt-5 max-w-sm">Embroidered caps at {money(caps[0].price)} and our nine-oil beard oil at {money(oil.price)}, plus shave cream, pomade and face masks.</p>
            <Link href="/shop" className="btn mt-6 bg-obsidian text-chrome hover:bg-charcoal">Visit the shop</Link>
          </div>
          <Link href="/shop" className="grid grid-cols-3 items-center" aria-label="Shop D’s Cutz caps">
            {caps.map((c) => <Image key={c.slug} src={c.image} width={c.w} height={c.h} alt={c.alt} sizes="(min-width:768px) 16rem, 33vw" className="on-silver h-auto w-full" />)}
          </Link>
        </div>
      </section>

      <section id="reviews" className="py-20 md:py-28">
        <div className="wrap">
          <h2 className="sr-only">Reviews</h2>
          <figure>
            <blockquote className="font-display text-[clamp(2.25rem,6vw,5rem)] leading-[1.02] text-balance">“{reviews[0].quote}”</blockquote>
            <figcaption className="mt-5 text-steel-lit">{reviews[0].author}, Google review</figcaption>
          </figure>
          <div className="mt-14 grid gap-10 border-t border-gunmetal pt-10 md:grid-cols-3">
            {reviews.slice(1).map((r) => (
              <figure key={r.author}>
                <blockquote className="text-xl leading-snug">“{r.quote}”</blockquote>
                <figcaption className="mt-3 text-steel-lit">{r.author}, Google review</figcaption>
              </figure>
            ))}
            <div className="flex flex-col items-start gap-3">
              <p>5.0 out of 5 from more than 900 reviews on Booksy.</p>
              <a href={site.booking} {...ext} className="btn btn-silver">Read reviews on Booksy</a>
              <a href={site.googleMaps} {...ext} className="link py-2">Leave a Google review</a>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-charcoal py-20 md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="h-section">Come see us</h2>
            <address className="mt-8 text-xl not-italic">{site.street}<br />{site.city}, {site.state} {site.zip}<br /><a href={site.phoneHref} className="link mt-2 inline-block py-1">{site.phone}</a></address>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={site.booking} {...ext} className="btn btn-silver">Book now</a>
              <a href={site.directions} {...ext} className="btn btn-line">Get directions</a>
            </div>
            <div className="mt-10 max-w-sm"><Hours /></div>
            <p className="mt-3 max-w-sm text-sm text-steel-lit">Holiday hours can differ, so check Booksy or call first.</p>
          </div>
          <div>
            <h3 className="mb-6 text-3xl">Send a message</h3>
            <ContactForm />
          </div>
          <iframe title="Map to D’s Cutz Barbershop" src={site.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-96 w-full border-0 bg-gunmetal grayscale lg:col-span-2" />
        </div>
      </section>
    </>
  );
}
