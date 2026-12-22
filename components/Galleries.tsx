"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Users, Play } from "lucide-react";
import { news, awards } from "@/data/content";
import { Heading, Photo } from "./Shared";
import Dialog from "./Dialog";

export function Coverage({ recognition = false }: { recognition?: boolean }) {
  const [start, setStart] = useState(0);
  const items = recognition ? awards : news;
  const name = recognition ? "award" : "news";
  return (
    <section className={recognition ? "awards" : ""} id={name}>
      <div className="wrap section">
        {recognition ? (
          <Heading
            label="Award & Recognition"
            title="A Decade of Trust. A Legacy of Excellence."
          >
            Our achievements are a reflection of the trust of our clients, the
            strength of our partnerships, and our commitment to raising industry
            standards.
          </Heading>
        ) : (
          <Heading
            label="Market Intelligence"
            title="Insights That Move Markets"
          >
            Stay ahead with expert perspectives, industry developments, and
            market analysis shaping the future of real estate.
          </Heading>
        )}
        <div className="mediaGrid">
          {!recognition && (
            <>
              <button
                className="round prev"
                aria-label="Previous insight"
                onClick={() =>
                  setStart((start + items.length - 1) % items.length)
                }
              >
                <ArrowLeft />
              </button>
              <button
                className="round next"
                aria-label="Next insight"
                onClick={() => setStart((start + 1) % items.length)}
              >
                <ArrowRight />
              </button>
            </>
          )}
          {items.map((_, index) => {
            const i = (index + start) % items.length;
            const [title, summary, source] = items[i];
            return (
              <article key={title} className="card mediaCard">
                <div className="poster">
                  <Photo name={name + i} alt={source} />
                </div>
                <div className="mediaText">
                  <span>
                    {recognition
                      ? i === 3
                        ? "Media Coverage"
                        : "Award"
                      : "Market Insights"}
                  </span>
                  <h3>{title}</h3>
                  <p>{summary}</p>
                  <div>
                    <Dialog title={title} trigger="Read more…">
                      <div className="poster">
                        <Photo name={name + i} alt={source} />
                      </div>
                      <p>{summary}</p>
                      <b>{source}</b>
                    </Dialog>
                    <b>{source}</b>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {recognition && (
          <Dialog
            className="button all"
            title="Awards & recognition"
            trigger="Click here To View All"
          >
            {awards.map(([title, detail], i) => (
              <div className="awardRow" key={title}>
                <div className="poster">
                  <Photo name={"award" + i} />
                </div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            ))}
          </Dialog>
        )}
      </div>
    </section>
  );
}
const events = [
  ["MAPPIC 2025", "Delhi", "150+"],
  ["InvestoXpert Property Expo", "Noida", "350+"],
  ["Maha Property Day 2024", "Noida", "500+"],
  ["Maha Property Day", "Noida", "500+"],
];
export function Events() {
  const [active, setActive] = useState(0);
  return (
    <section className="events section">
      <div>
        <Heading label="Past Events" title="Meet, Learn & Grow Together">
          We bring homebuyers, investors, and experts together through events
          that help you learn, connect, and make better property decisions.
        </Heading>
        <Dialog
          className="button"
          title="Past events"
          trigger={
            <>
              View All Events <ArrowRight size={16} />
            </>
          }
        >
          {events.map(([title, city, count], i) => (
            <div key={title}>
              <div className="landscape">
                <Photo name={"event" + i} />
              </div>
              <h3>{title}</h3>
              <p>
                {city} · {count} attendees
              </p>
            </div>
          ))}
        </Dialog>
      </div>
      <div className="eventList">
        {events.map((_, index) => {
          const i = (index + active) % events.length;
          const [title, city, count] = events[i];
          return (
            <button
              key={title}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <Photo name={"event" + i} />
              <span>
                <b>{title}</b>
                {city}
                <small>
                  <Users size={14} /> {count} Attendees
                </small>
              </span>
            </button>
          );
        })}
      </div>
      <button
        className="round"
        aria-label="Next event"
        onClick={() => setActive((active + 1) % events.length)}
      >
        <ArrowRight />
      </button>
    </section>
  );
}
const stories = [
  ["Rahul & Nisha Malhotra", "Noida"],
  ["Vikram Mehta", "Mumbai"],
  ["Rahul Sharma", "Gurugram"],
  ["Rajeev Mehta", "Pune"],
];
export function Stories() {
  const [active, setActive] = useState(0);
  const [name, city] = stories[active];
  const quote =
    "Buying a home seemed difficult at first, but the InvestoXpert team made everything easy to understand. They guided us at every step and helped us make the right decision without any pressure.";
  return (
    <section className="stories">
      <div className="wrap section">
        <div>
          <Heading label="Video Testimonials" title="Their Stories Say It Best">
            Hear from the families and investors who trusted us with one of
            life&apos;s most important decisions.
          </Heading>
          <button
            className="watch"
            onClick={() => setActive((active + 1) % stories.length)}
          >
            <Play /> Next Story
          </button>
        </div>
        <div>
          <figure>
            <Dialog
              title={name}
              className="film"
              trigger={
                <>
                  <Photo
                    name={"story" + active}
                    sizes="(max-width: 900px) 100vw, 45vw"
                  />
                  <Play aria-label={"View story of " + name} />
                </>
              }
            >
              <div className="landscape">
                <Photo name={"story" + active} />
              </div>
              <p>Homebuyers, {city}</p>
              {active === 0 && <p>{quote}</p>}
              <p>Video unavailable in this preview.</p>
            </Dialog>
            <figcaption>
              {active === 0 && <p>“{quote}”</p>}
              <b>— {name}</b>
              <br />
              <i>Homebuyers, {city}</i>
            </figcaption>
          </figure>
          <div className="dots">
            {stories.map(([n], i) => (
              <button
                key={n}
                aria-label={n}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </div>
        <div className="storyList">
          {stories.map(
            ([n, c], i) =>
              i !== active && (
                <button key={n} onClick={() => setActive(i)}>
                  <span>
                    <Photo name={"story" + i} />
                  </span>
                  <span>
                    <b>{n}</b>InvestoXpert in <em>{c}</em>
                  </span>
                </button>
              ),
          )}
        </div>
      </div>
    </section>
  );
}
