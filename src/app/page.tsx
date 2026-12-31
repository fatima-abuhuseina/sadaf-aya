"use client";

import React, { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LanternOpening from "./LanternOpening";
import BackgroundMusicMuslim1, {
  BackgroundMusicHandle,
} from "./BackgroundMusicMuslim1";
import VerseSection from "./VerseSection";
import FamiliesSection from "./FamiliesSection";
import ScratchRevealSection from "./ScratchRevealSection";
import EventsSection from "./EventsSection";
import CountdownSection from "./CountdownSection";
import WithLoveSection from "./WithLoveSection";
import "./muslim1.css";

export default function MuslimCard1Page() {
  const stageRef = useRef<HTMLElement>(null);
  const musicRef = useRef<BackgroundMusicHandle>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const startAudioOnce = () => {
      musicRef.current?.start();
    };
    stage.addEventListener("pointerdown", startAudioOnce, {
      once: true,
      passive: true,
    });

    gsap.registerPlugin(ScrollTrigger);

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const items = stage.querySelectorAll<HTMLElement>(".m1-reveal");
      gsap.set(items, { opacity: 0, y: 28 });

      // Trigger on each line so slow scrolling never misses the reveal.
      ScrollTrigger.batch(items, {
        scroller: stage,
        start: "top 88%",
        once: true,
        interval: 0.09,
        onEnter: (visible) => {
          gsap.to(visible, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.14,
            ease: "power3.out",
            clearProps: "opacity,transform",
          });
        },
      });
    });

    return () => {
      motion.revert();
      stage.removeEventListener("pointerdown", startAudioOnce);
    };
  }, []);

  const startMusic = useCallback(() => musicRef.current?.start(), []);

  return (
    <div className="m1-root">
      <BackgroundMusicMuslim1 ref={musicRef} />

      <main ref={stageRef} className="m1-stage">
        <LanternOpening onStart={startMusic} />
        <div>
          {/* Section 2: Quranic Verse + Mosque Silhouette */}
          <VerseSection />

          {/* Section 3: Together With Their Families */}
          <FamiliesSection />

          {/* Scratch to Reveal Oval Frame */}
          <ScratchRevealSection />

          {/* Section 4: Wedding Events */}
          <EventsSection />

          {/* Section 5: Save the Date & Countdown */}
          <CountdownSection />

          {/* Section 6: With Love & Prayers */}
          <WithLoveSection />
        </div>
      </main>
    </div>
  );
}
