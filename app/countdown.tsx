"use client";

import { useEffect, useState } from "react";

const TARGET = new Date("2026-08-14T12:00:00+02:00");

type Remaining = {
  days: number;
  hours: number;
  minutes: number;
};

function getRemaining(now: Date): Remaining | null {
  const diff = TARGET.getTime() - now.getTime();
  if (diff <= 0) return null;

  const totalMinutes = Math.floor(diff / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  return { days, hours, minutes };
}

export default function Countdown() {
  const [remaining, setRemaining] = useState<Remaining | null | undefined>(
    undefined,
  );

  useEffect(() => {
    const update = () => setRemaining(getRemaining(new Date()));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  if (remaining === undefined) {
    return (
      <div className="countdown" aria-label="Compte à rebours">
        <p>Le rendez-vous approche</p>
        <span className="countdown__fallback">14 · 08 · 2026</span>
      </div>
    );
  }

  if (remaining === null) {
    return (
      <div className="countdown" aria-live="polite">
        <p>Le rendez-vous approche</p>
        <span className="countdown__started">L’événement a commencé</span>
      </div>
    );
  }

  return (
    <div className="countdown" aria-live="polite">
      <p>Le rendez-vous approche</p>
      <div>
        <span>
          <strong>{remaining.days}</strong>{" "}
          {remaining.days <= 1 ? "jour" : "jours"}
        </span>
        <span>
          <strong>{remaining.hours}</strong>{" "}
          {remaining.hours <= 1 ? "heure" : "heures"}
        </span>
        <span>
          <strong>{remaining.minutes}</strong> min
        </span>
      </div>
    </div>
  );
}
