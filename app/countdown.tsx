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
      <section className="countdown" aria-label="Compte à rebours">
        <p className="countdown__eyebrow">Le rendez-vous approche</p>
        <p className="countdown__fallback">14 · 08 · 2026</p>
      </section>
    );
  }

  if (remaining === null) {
    return (
      <section className="countdown" aria-live="polite">
        <p className="countdown__eyebrow">Le rendez-vous approche</p>
        <p className="countdown__started">L’événement a commencé</p>
      </section>
    );
  }

  return (
    <section className="countdown" aria-live="polite">
      <p className="countdown__eyebrow">Le rendez-vous approche</p>
      <div className="countdown__grid">
        <div className="countdown__item">
          <span className="countdown__value">{remaining.days}</span>
          <span className="countdown__unit">
            {remaining.days <= 1 ? "jour" : "jours"}
          </span>
        </div>
        <div className="countdown__item">
          <span className="countdown__value">{remaining.hours}</span>
          <span className="countdown__unit">
            {remaining.hours <= 1 ? "heure" : "heures"}
          </span>
        </div>
        <div className="countdown__item">
          <span className="countdown__value">{remaining.minutes}</span>
          <span className="countdown__unit">min</span>
        </div>
      </div>
    </section>
  );
}
