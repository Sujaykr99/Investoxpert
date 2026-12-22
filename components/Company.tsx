import {
  ShieldCheck,
  IndianRupee,
  TrendingUp,
  Handshake,
  MapPin,
  Phone,
  Clock,
  Mail,
  Building2,
  Users,
} from "lucide-react";
import { offices, steps } from "@/data/content";
import { Heading, Contact, Photo } from "./Shared";
const benefits = [
  [
    ShieldCheck,
    "Verified Network",
    "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects.",
  ],
  [
    IndianRupee,
    "Strategic Advisory",
    "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans.",
  ],
  [
    TrendingUp,
    "Research-Led Insights",
    "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance.",
  ],
  [
    Handshake,
    "End-to-End Assistance",
    "From property selection to post-sales support, we stay with you throughout your investment journey.",
  ],
] as const;
export function Benefits() {
  return (
    <>
      <section className="consult">
        <div>
          <Heading
            label="Your journey starts here"
            title="Schedule a Free Consultation"
          >
            A home is more than just a place, it’s where your story begins.
            We’re here to listen, guide, and make your dream home a reality,
            step by step.
          </Heading>
          <Contact />
        </div>
      </section>
      <section className="benefits" id="about">
        <div className="wrap section">
          <div>
            <Heading
              label="Why InvestoXpert"
              title="Why Thousands Trust InvestoXpert"
            >
              Backed by market expertise, trusted partnerships, and a
              client-first approach, we help investors make informed real estate
              decisions with confidence.
            </Heading>
            <a href="#journey">Know more about us　→</a>
          </div>
          {benefits.map(([Icon, title, text]) => (
            <article key={title} className="card">
              <Icon />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
const numbers = [
  [Building2, "8", "Experience Centres", "Across India’s key markets"],
  [Users, "200+", "Investment Advisors", "Certified real estate experts"],
  [Handshake, "5,000+", "Client Meetings", "Successful consultations"],
  [
    MapPin,
    "",
    "Pan India Presence",
    "Strong footprint. Local expertise. National reach.",
  ],
] as const;
export function Offices() {
  return (
    <section className="wrap section offices" id="offices">
      <Heading
        label="Our Presence"
        title="Across Cities. United by Expertise."
      />
      <div className="grid four">
        {offices.map(([city, address], i) => (
          <article key={city} className="card">
            <div className="landscape">
              <Photo name={"office" + i} />
              <span>
                {i === 0 || i > 3 ? "Head Office" : "Experience Centre"}
              </span>
            </div>
            <div className="body">
              <h3>{city}</h3>
              <p>
                <MapPin />
                {address}
              </p>
              <p>
                <Clock />
                Mon – Fri: 9:30 AM – 6:30 PM
              </p>
              <a href="tel:+919880083870">
                <Phone />
                +91 98800 83870
              </a>
              <a href="mailto:info@investoxpert.com">
                <Mail />
                info@investoxpert.com
              </a>
              <div>
                <a
                  href={
                    "https://www.google.com/maps/search/?api=1&query=" +
                    encodeURIComponent(address)
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  View On Maps <MapPin />
                </a>
                <Contact
                  label="Book Appointment"
                  subject={"Appointment request – " + city}
                />
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="stats">
        {numbers.map(([Icon, value, title, detail]) => (
          <div key={title}>
            <Icon />
            <div>
              <strong>{value}</strong>
              {title}
              <small>{detail}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Journey() {
  return (
    <section id="journey" className="wrap journey">
      <div className="advice">
        <Heading
          label="Our Investment Journey"
          title="Buy Your Dream Home with Confidence"
        >
          Finding the right home doesn&apos;t have to be complicated. Our team
          guides you from property search to home ownership.
        </Heading>
        <div>
          <Photo name="advice" sizes="(max-width: 700px) 100vw, 50vw" />
        </div>
      </div>
      <div className="commitment">
        <h2>Our Commitment. Your Growth.</h2>
        <p>
          Our experts guide you through every stage with clear advice, honest
          support, and complete transparency.
        </p>
      </div>
      <ol>
        {steps.map(([title, text], i) => (
          <li key={title}>
            <div className="landscape">
              <Photo name={"step" + i} />
            </div>
            <div>
              <span>0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
