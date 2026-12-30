"use client";
import { useState } from "react";
import { site } from "@/lib/site";

type State = { kind: "idle" | "busy" | "ok" | "error"; message?: string; fields?: Record<string, string> };

export function ContactForm() {
  const [state, setState] = useState<State>({ kind: "idle" });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ kind: "busy" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (res.ok) { form.reset(); setState({ kind: "ok", message: data.message }); }
      else setState({ kind: "error", message: data.error, fields: data.fields });
    } catch {
      setState({ kind: "error", message: `Your message didn’t send. Check your connection and try again, or call ${site.phone}.` });
    }
  }

  const err = (n: string) => state.fields?.[n];
  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`c-${name}`} className="mb-1 block">{label}</label>
      <input id={`c-${name}`} name={name} className="field" aria-invalid={!!err(name)} aria-describedby={err(name) ? `e-${name}` : undefined} {...props} />
      {err(name) && <p id={`e-${name}`} className="mt-1 text-sm">{err(name)}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      {field("name", "Full name", { autoComplete: "name", required: true })}
      {field("phone", "Phone, optional", { type: "tel", autoComplete: "tel" })}
      {field("email", "Email", { type: "email", autoComplete: "email", required: true })}
      <div>
        <label htmlFor="c-topic" className="mb-1 block">What’s it about?</label>
        <select id="c-topic" name="topic" className="field">
          <option>Appointments</option><option>After-hours haircut</option><option>Shop order or product</option><option>Something else</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-message" className="mb-1 block">Message</label>
        <textarea id="c-message" name="message" rows={5} required className="field py-3" aria-invalid={!!err("message")} aria-describedby={err("message") ? "e-message" : undefined} />
        {err("message") && <p id="e-message" className="mt-1 text-sm">{err("message")}</p>}
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button className="btn btn-silver" disabled={state.kind === "busy"}>{state.kind === "busy" ? "Sending…" : "Send message"}</button>
        <p role="status" className="flex-1 basis-60">{state.kind !== "busy" && state.message}</p>
      </div>
    </form>
  );
}
