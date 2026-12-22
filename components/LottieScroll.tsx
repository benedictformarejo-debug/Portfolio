"use client";
import { useEffect, useRef, type ReactNode } from "react";
import type { AnimationItem } from "lottie-web";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function LottieScroll({ src }: { src: string }) {
  const box = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const anim = useRef<AnimationItem | null>(null);

  useEffect(() => {
    let dead = false;
    import("lottie-web").then((m) => {
      if (dead || !box.current) return;
      anim.current = m.default.loadAnimation({
        container: box.current,
        renderer: "svg",
        loop: false,
        autoplay: false,
        path: src,
      });
      anim.current.addEventListener("DOMLoaded", () => ScrollTrigger.refresh());
    });
    return () => {
      dead = true;
      anim.current?.destroy();
      anim.current = null;
    };
  }, [src]);

  useEffect(() => {
    if (!wrap.current) return;
    const st = ScrollTrigger.create({
      trigger: wrap.current,
      start: "top 50%",
      end: "bottom 60%",
      refreshPriority: -1,
      onUpdate: (self) => {
        const a = anim.current;
        if (a && a.totalFrames > 1) a.goToAndStop(self.progress * (a.totalFrames - 1), true);
      },
    });
    return () => st.kill();
  }, []);

  return (
    <div ref={wrap}>
      <div ref={box} />
    </div>
  );
}