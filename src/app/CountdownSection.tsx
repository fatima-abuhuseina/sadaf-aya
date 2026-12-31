"use client";

import React, { useEffect, useState } from "react";
import { CalendarPlus } from "lucide-react";

const TARGET_DATE = new Date("2027-01-24T10:00:00+01:00").getTime();

function computeTimeLeft() {
  const diff = Math.max(0, TARGET_DATE - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const GOOGLE_CALENDAR_URL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  "&text=" +
  encodeURIComponent("Nikah — Raja Sadaf & Mabrouk Aya") +
  "&dates=20270124T090000Z/20270124T120000Z" +
  "&details=" +
  encodeURIComponent(
    "Nikah of Raja Sadaf & Mabrouk Aya at 10:00 AM at the Islamic Cultural Centre of Italy and Grand Mosque of Rome."
  ) +
  "&location=" +
  encodeURIComponent(
    "Islamic Cultural Centre of Italy and Grand Mosque of Rome, Viale della Moschea, 85, 00197 Roma RM"
  );

export default function CountdownSection() {
  const [time, setTime] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    setTime(computeTimeLeft());
    const id = window.setInterval(() => {
      setTime(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const cells = [
    { label: "DAYS", value: time ? String(time.days).padStart(2, "0") : "--" },
    {
      label: "HOURS",
      value: time ? String(time.hours).padStart(2, "0") : "--",
    },
    {
      label: "MINS",
      value: time ? String(time.minutes).padStart(2, "0") : "--",
    },
    {
      label: "SECS",
      value: time ? String(time.seconds).padStart(2, "0") : "--",
    },
  ];

  return (
    <section
      id="countdown"
      className="m1-section"
      aria-label="Save the Date and Countdown"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/cards/muslim-card1/section-bg-plain.jpg"
        alt=""
        aria-hidden="true"
        className="m1-section-bg"
      />

      <div className="m1-countdown-content">
        <p className="m1-eyebrow m1-reveal" style={{ marginBottom: 14 }}>
          Counting Down
        </p>
        <h2 className="m1-cd-title m1-reveal">Save the Date</h2>
        <p className="m1-cd-subtitle m1-reveal">
          Sunday · 24 January 2027 · Rome
        </p>

        <div className="m1-cd-frame m1-reveal">
          <div className="m1-cd-grid">
            {cells.map((c) => (
              <div key={c.label} className="m1-cd-cell">
                <span className="m1-cd-val">{c.value}</span>
                <span className="m1-cd-lbl">{c.label}</span>
              </div>
            ))}
          </div>
        </div>

        <a
          href={GOOGLE_CALENDAR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="m1-cal-btn m1-reveal"
        >
          <CalendarPlus size={14} strokeWidth={1.8} />
          <span>Add to Calendar</span>
        </a>
      </div>
    </section>
  );
}
