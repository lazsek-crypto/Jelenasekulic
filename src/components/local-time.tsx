"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Podgorica",
  hour: "2-digit",
  minute: "2-digit",
  timeZoneName: "short",
});

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 1000);
  return () => clearInterval(timer);
}

/** The time in Podgorica, "14:20 CET" (CEST in summer). */
export function LocalTime({ label }: { label: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () => format.format(new Date()),
    () => "--:-- CET",
  );
  return (
    <span className="tabular-nums">
      <span className="sr-only">{label}: </span>
      {time}
    </span>
  );
}
