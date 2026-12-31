"use client";

import React from "react";

export default function WithLoveSection() {
  return (
    <section
      id="with-love"
      className="m1-section"
      aria-label="With Love and Prayers"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/cards/muslim-card1/section-bg-roses.jpg"
        alt=""
        aria-hidden="true"
        className="m1-section-bg"
      />

      <div className="m1-love-content">
        <h2 className="m1-love-heading m1-reveal">With love</h2>
        <p className="m1-love-note m1-reveal">
          Please join us in celebrating
          <br />
          and keep us in your prayers.
        </p>
        <p className="m1-love-names m1-reveal">Raja Sadaf &amp; Mabrouk Aya</p>
      </div>
    </section>
  );
}
