"use client";
import { useEffect, useState } from "react";
import { clock, hours } from "@/lib/site";

export function Hours() {
  const [today, setToday] = useState("");
  useEffect(() => setToday(new Date().toLocaleDateString("en-US", { weekday: "long", timeZone: "America/Los_Angeles" })), []);
  const week = [...hours.slice(1), hours[0]];
  return (
    <dl className="tabular-nums">
      {week.map((h) => (
        <div key={h.day} className={`flex justify-between gap-4 py-0.5 ${h.day === today ? "font-semibold text-chrome" : "text-silver"}`}>
          <dt>{h.day}</dt>
          <dd>{h.open ? `${clock(h.open)} – ${clock(h.close)}` : "Closed"}</dd>
        </div>
      ))}
    </dl>
  );
}
