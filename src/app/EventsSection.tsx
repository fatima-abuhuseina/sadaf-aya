"use client";

import React from "react";
import { MapPin } from "lucide-react";

interface WeddingEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  mapUrl: string;
  artSrc: string;
  artAlt: string;
}

const EVENTS: WeddingEvent[] = [
  {
    id: "nikah",
    title: "Nikah",
    date: "Sunday, 24 January 2027",
    time: "Time to be announced",
    venue:
      "Islamic Cultural Centre of Italy and Grand Mosque of Rome, Viale della Moschea, 85, 00197 Roma RM",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(
        "Islamic Cultural Centre of Italy and Grand Mosque of Rome, Viale della Moschea, 85, 00197 Roma RM"
      ),
    artSrc: "/cards/muslim-card1/nikah-couple.png",
    artAlt: "Bride and groom seated during the Nikah ceremony",
  },
];

export default function EventsSection() {
  return (
    <section id="events" className="m1-section" aria-label="Wedding Events">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/cards/muslim-card1/section-bg-plain.jpg"
        alt=""
        aria-hidden="true"
        className="m1-section-bg"
      />

      <div className="m1-events-content">
        <p className="m1-eyebrow m1-reveal">Wedding Events</p>

        <div className="m1-event-list">
          {EVENTS.map((ev) => (
            <article key={ev.id} className="m1-event-row m1-reveal">
              <div className="m1-event-art-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ev.artSrc}
                  alt={ev.artAlt}
                  className="m1-event-art"
                />
              </div>

              <div className="m1-event-info">
                <h2 className="m1-event-title">{ev.title}</h2>
                <p className="m1-event-date">{ev.date}</p>
                <p className="m1-event-time">{ev.time}</p>
                <p className="m1-event-venue">{ev.venue}</p>
                <a
                  href={ev.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="m1-map-link"
                >
                  <MapPin size={11} strokeWidth={1.9} />
                  <span>Directions</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
