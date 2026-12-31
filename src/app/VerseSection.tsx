"use client";

import React from "react";

export default function VerseSection() {
  return (
    <section id="verse" className="m1-section" aria-label="Quranic Blessing">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/cards/muslim-card1/section-bg-mosque.jpg"
        alt=""
        aria-hidden="true"
        className="m1-section-bg"
      />

      <div className="m1-verse-content">
        <p className="m1-arabic m1-reveal" lang="ar">
          وَخَلَقْنَاكُمْ أَزْوَاجًا
        </p>
        <p className="m1-verse-line m1-reveal">And We created you</p>
        <p className="m1-verse-italic m1-reveal">in pairs</p>
        <div className="m1-hairline m1-reveal" />
        <p className="m1-verse-ref m1-reveal">Surah An-Naba 78:8</p>
      </div>
    </section>
  );
}
