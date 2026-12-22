"use client";
import { useEffect, useState } from "react";

export default function LiveClock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setT(
        d.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" }) +
          " " +
          d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
      );
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return <span>{t}</span>;
}
