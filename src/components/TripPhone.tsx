"use client";

import { useEffect, useState } from "react";
import { Phone } from "./Phone";

export type TripScreen = { id: string; screen: string; alt: string };

// Telefon, který na počítači stojí vedle kapitol a ukazuje obrazovku té, která je uprostřed okna.
export function TripPhone({ screens }: { screens: TripScreen[] }) {
  const [active, setActive] = useState(screens[0].id);

  useEffect(() => {
    let frame = 0;
    // Platí poslední kapitola, která začala nad středem okna; před první platí první.
    const update = () => {
      frame = 0;
      let current = screens[0].id;
      for (const s of screens) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight / 2) current = s.id;
      }
      setActive(current);
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [screens]);

  return (
    <div className="trip-phone">
      {screens.map((s) => (
        <div key={s.id} className={`trip-screen${s.id === active ? " on" : ""}`} aria-hidden={s.id !== active}>
          <Phone screen={s.screen} alt={s.alt} sizes="(min-width: 1024px) 320px, 1px" />
        </div>
      ))}
    </div>
  );
}
