"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

export default function ScratchRevealSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const [hasStarted, setHasStarted] = useState(false);
  const [isFullyRevealed, setIsFullyRevealed] = useState(false);

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, width, height);

    // 1. Metallic champagne / antique gold brushed foil gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#D9CEBF");
    grad.addColorStop(0.2, "#EFE8DE");
    grad.addColorStop(0.4, "#C8B9A6");
    grad.addColorStop(0.65, "#F5EFE7");
    grad.addColorStop(0.85, "#DDD1C2");
    grad.addColorStop(1, "#C2B29D");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // 2. Soft metallic specular highlight stripes
    const specGrad = ctx.createLinearGradient(0, 0, width * 0.7, height);
    specGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
    specGrad.addColorStop(0.35, "rgba(255, 255, 255, 0.45)");
    specGrad.addColorStop(0.45, "rgba(255, 255, 255, 0.65)");
    specGrad.addColorStop(0.55, "rgba(255, 255, 255, 0.35)");
    specGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = specGrad;
    ctx.fillRect(0, 0, width, height);

    // 3. Subtle noise/grain texture for realistic foil look
    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const noise = (Math.random() - 0.5) * 14;
      data[i] = Math.min(255, Math.max(0, data[i] + noise));
      data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
      data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
    }
    ctx.putImageData(imgData, 0, 0);

    setHasStarted(false);
    setIsFullyRevealed(false);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
        initCanvas();
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [initCanvas]);

  const checkScratchPercentage = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;

    let transparentCount = 0;
    let totalSampled = 0;
    const step = 8;

    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const idx = (y * w + x) * 4;
        totalSampled++;
        if (data[idx + 3] === 0) transparentCount++;
      }
    }

    const pct = Math.round((transparentCount / Math.max(1, totalSampled)) * 100);
    if (pct > 45 && !isFullyRevealed) {
      setIsFullyRevealed(true);
    }
  }, [isFullyRevealed]);

  const scratch = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const currentX = (clientX - rect.left) * scaleX;
    const currentY = (clientY - rect.top) * scaleY;

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(34, canvas.width * 0.16);

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(currentX, currentY);
      ctx.stroke();
    } else {
      ctx.arc(currentX, currentY, ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fill();
    }

    lastPointRef.current = { x: currentX, y: currentY };
    if (!hasStarted) setHasStarted(true);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    isDrawingRef.current = true;
    lastPointRef.current = null;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    scratch(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    scratch(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isDrawingRef.current) {
      isDrawingRef.current = false;
      lastPointRef.current = null;
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // ignore
      }
      checkScratchPercentage();
    }
  };

  return (
    <section
      id="scratch-reveal"
      className="m1-section"
      aria-label="Scratch to Reveal Couple Photo"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/cards/muslim-card1/section-bg-plain.jpg"
        alt=""
        aria-hidden="true"
        className="m1-section-bg"
      />

      <div className="m1-scratch-content">
        <p className="m1-eyebrow m1-reveal" style={{ marginBottom: 10 }}>
          Scratch to Reveal
        </p>
        <h2 className="m1-scratch-title m1-reveal">A Moment to Cherish</h2>
        <p className="m1-scratch-sub m1-reveal">
          Gently scratch the frame to reveal our special moment.
        </p>

        <div className="m1-oval-stage m1-reveal">
          {/* Layer 0: Couple photo inside oval cutout */}
          <div className="m1-oval-inner m1-oval-photo-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/cards/muslim-card1/couple-scratch.jpg"
              alt="Raja Sadaf and Mabrouk Aya"
              className="m1-oval-photo"
              draggable={false}
            />
            <div className="m1-oval-vignette" aria-hidden="true" />
          </div>

          {/* Layer 1: Scratch foil canvas */}
          <div
            className={`m1-oval-foil${isFullyRevealed ? " is-revealed" : ""}`}
          >
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              aria-label="Scratch foil to reveal the couple photo"
            />
            {!hasStarted && !isFullyRevealed && (
              <span className="m1-foil-hint" aria-hidden="true">
                Scratch here
              </span>
            )}
          </div>

          {/* Layer 2: Ornate Ivory Floral Oval Frame */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/cards/muslim-card1/oval-frame.png"
            alt="Ornate ivory floral oval frame"
            className="m1-oval-frame"
            draggable={false}
          />
        </div>

        {hasStarted && (
          <button
            type="button"
            className="m1-scratch-reset"
            onClick={initCanvas}
          >
            <RotateCcw size={11} strokeWidth={1.9} />
            <span>Scratch again</span>
          </button>
        )}
      </div>
    </section>
  );
}
