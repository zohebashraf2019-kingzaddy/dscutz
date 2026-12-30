"use client";
import { site } from "@/lib/site";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <h1 className="h-section">This page didn’t load.</h1>
      <p className="mt-5">Try again, or call <a className="link" href={site.phoneHref}>{site.phone}</a>.</p>
      <button type="button" onClick={reset} className="btn btn-silver mt-7">Try again</button>
    </div>
  );
}
