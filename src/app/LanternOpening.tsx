"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ChevronDown, RotateCcw } from "lucide-react";

const base = "/cards/muslim-card1/opening";
const frame = (index: number) =>
  base + "/ribbon/" + String(index + 1).padStart(2, "0") + ".jpg";

export default function LanternOpening({ onStart }: { onStart: () => void }) {
  const hero = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = hero.current!;
    const stage = root.parentElement!;
    const details = root.nextElementSibling as HTMLElement;
    const video = root.querySelector("video")!;
    const cover = root.querySelector<HTMLImageElement>(".m1-ribbon")!;
    const handle = root.querySelector<HTMLButtonElement>(".m1-pull")!;
    const replay = root.querySelector<HTMLButtonElement>(".m1-replay")!;
    const next = root.querySelector<HTMLButtonElement>(".m1-scroll-cue")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const progress = { value: 0 };
    let pointer: number | null = null;
    let startY = 0;
    let moved = false;
    let busy = false;
    let active = true;
    const frames: HTMLImageElement[] = [];

    function draw() {
      const index = Math.round(progress.value * 47);
      const image = frames[index];
      if (image?.naturalWidth && cover.src !== image.src) cover.src = image.src;
    }

    // Keep the endpoints available first, even on a slow connection.
    for (const i of [0, 47, ...Array.from({ length: 46 }, (_, n) => n + 1)]) {
      const image = new Image();
      frames[i] = image;
      image.onload = draw;
      image.src = frame(i);
    }

    function reset() {
      video.pause();
      video.currentTime = 0;
      delete root.dataset.still;
      stage.scrollTo({ top: 0, behavior: "instant" });
      stage.style.overflowY = "hidden";
      details.inert = true;
      root.dataset.phase = "closed";
      busy = false;
      moved = false;
      progress.value = 0;
      cover.src = frame(0);
    }
    reset();

    function reveal() {
      root.dataset.phase = "opening";
      const finish = () => {
        if (!active || root.dataset.phase !== "opening") return;
        root.dataset.phase = "open";
        stage.style.overflowY = "auto";
        details.inert = false;
        next.focus({ preventScroll: true });
      };
      const fallback = () => {
        if (!active || root.dataset.phase === "closed") return;
        video.pause();
        root.dataset.still = "true";
      };
      if (reduced.matches || video.error) fallback();
      else video.play().catch(fallback);
      if (reduced.matches) finish();
      else gsap.delayedCall(0.72, finish);
    }

    function settle(open: boolean) {
      if (busy) return;
      busy = true;
      if (open) {
        onStart();
        navigator.vibrate?.(12);
      }
      gsap.to(progress, {
        value: open ? 1 : 0,
        duration: reduced.matches
          ? 0
          : open
            ? Math.max(0.45, 1.45 * (1 - progress.value))
            : 0.38,
        ease: open ? "power1.inOut" : "power3.out",
        onUpdate: draw,
        onComplete: () => {
          if (open) reveal();
          else busy = false;
        },
      });
    }

    function press(e: PointerEvent) {
      if (busy || pointer !== null || e.button !== 0) return;
      pointer = e.pointerId;
      handle.setPointerCapture(pointer);
      startY = e.clientY;
      moved = false;
    }
    function drag(e: PointerEvent) {
      if (pointer !== e.pointerId) return;
      const dy = e.clientY - startY;
      if (Math.abs(dy) > 4) moved = true;
      progress.value = gsap.utils.clamp(0, 1, dy / (root.clientHeight * 0.24));
      if (!reduced.matches) draw();
    }
    function release(e: PointerEvent) {
      if (pointer !== e.pointerId) return;
      pointer = null;
      settle(e.type === "pointerup" && (!moved || progress.value >= 0.32));
    }
    function activate(e: MouseEvent) {
      if (e.detail === 0) settle(true);
    }
    function restart() {
      reset();
      handle.focus({ preventScroll: true });
    }
    function proceed() {
      stage.scrollTo({
        top: root.offsetHeight,
        behavior: reduced.matches ? "instant" : "smooth",
      });
    }
    function videoError() {
      if (root.dataset.phase !== "closed") root.dataset.still = "true";
    }
    function videoEnded() {
      // Show crisp Section 1 hero-card.jpg once curtains finish opening
      if (root.dataset.phase !== "closed") root.dataset.still = "true";
    }

    const controller = new AbortController();
    const options = { signal: controller.signal };
    handle.addEventListener("pointerdown", press, options);
    handle.addEventListener("pointermove", drag, options);
    handle.addEventListener("pointerup", release, options);
    handle.addEventListener("pointercancel", release, options);
    handle.addEventListener("lostpointercapture", release, options);
    handle.addEventListener("click", activate, options);
    replay.addEventListener("click", restart, options);
    next.addEventListener("click", proceed, options);
    video.addEventListener("error", videoError, options);
    video.addEventListener("ended", videoEnded, options);
    return () => {
      active = false;
      controller.abort();
      gsap.killTweensOf(progress);
      frames.forEach((image) => {
        image.onload = null;
      });
      video.pause();
      stage.style.overflowY = "";
      details.inert = false;
    };
  }, [onStart]);

  return (
    <section
      ref={hero}
      className="m1-hero"
      data-phase="closed"
      aria-label="Raja Sadaf and Mabrouk Aya · Nikah invitation · 24 January 2027"
    >
      <video
        className="m1-hero-img"
        muted
        playsInline
        preload="auto"
        src={base + "/curtains.mp4"}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="m1-hero-img m1-ribbon"
        src={frame(0)}
        alt=""
        draggable={false}
      />
      <div className="m1-panel m1-left" />
      <div className="m1-panel m1-right" />
      <button
        type="button"
        className="m1-pull"
        aria-label="Pull the lantern down or tap to open the invitation"
      />
      <button type="button" className="m1-replay" aria-label="Replay invitation">
        <RotateCcw size={16} />
      </button>
      <button type="button" className="m1-scroll-cue">
        Continue <ChevronDown size={13} />
      </button>
    </section>
  );
}
