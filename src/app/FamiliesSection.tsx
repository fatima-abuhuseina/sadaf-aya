"use client";

import React from "react";

export default function FamiliesSection() {
  return (
    <section
      id="families"
      className="m1-section"
      aria-label="Together With Their Families"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/cards/muslim-card1/section-bg-roses.jpg"
        alt=""
        aria-hidden="true"
        className="m1-section-bg"
      />

      <div className="m1-families-content">
        <div className="m1-ribbon-plaque m1-reveal">
          <svg
            viewBox="0 0 320 48"
            preserveAspectRatio="none"
            className="m1-ribbon-svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="m1Plaque" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6b4e30" />
                <stop offset="50%" stopColor="#86643f" />
                <stop offset="100%" stopColor="#6b4e30" />
              </linearGradient>
            </defs>
            <path
              d="M 18 4 C 14 14, 6 20, 2 24 C 6 28, 14 34, 18 44 L 302 44 C 306 34, 314 28, 318 24 C 314 20, 306 14, 302 4 Z"
              fill="url(#m1Plaque)"
              stroke="#c9a870"
              strokeWidth="1"
              strokeOpacity="0.45"
            />
          </svg>
          <span className="m1-ribbon-text">Together with their families</span>
        </div>

        <div className="m1-reveal">
          <h2 className="m1-person-name">Raja Sadaf</h2>
        </div>

        <div className="m1-amp m1-reveal" aria-hidden="true">
          &amp;
        </div>

        <div className="m1-reveal">
          <h2 className="m1-person-name">Mabrouk Aya</h2>
        </div>
      </div>
    </section>
  );
}
