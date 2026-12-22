import Image from "next/image";
import { Logo } from "./Shared";
import Search from "./Search";
import Dialog from "./Dialog";
const developers = [
  "Palm Olympia",
  "M3M",
  "Lodha",
  "DLF",
  "Sobha Realty",
  "Omaxe",
  "Emaar India",
];
export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="family">
          <Image
            src="/images/family.webp"
            alt=""
            fill
            sizes="(max-width: 760px) 100vw, 55vw"
            preload
          />
        </div>
        <header>
          <Logo />
          <a href="#contact">Contact Us</a>
        </header>
        <div className="wrap heroInner">
          <div className="intro">
            <p>Trusted by 10,000+ property buyers</p>
            <h1>
              <span>India’s</span>
              <strong>#1</strong> Real Estate Partner
            </h1>
            <p>
              We don&apos;t just help you find a property. From identifying
              high-potential opportunities to supporting you beyond the
              purchase, InvestoXpert brings the expertise needed to help you
              invest with confidence all across India.
            </p>
          </div>
          <Search />
        </div>
      </section>
      <div className="partners">
        <div className="wrap">
          <h2>
            Our trusted <br />
            developers
          </h2>
          {developers.map((name, i) => (
            <Image
              key={name}
              width={100}
              height={50}
              src={"/images/brand" + i + ".webp"}
              alt={name}
            />
          ))}
          <Dialog title="Our trusted developers" trigger="& 50+ More">
            <p>{developers.join(" · ")} · Adani Realty · ACE</p>
            <p>
              Contact our team for the full developer network and available
              projects.
            </p>
            <a href="tel:+919880083870" className="button">
              Call an advisor
            </a>
          </Dialog>
        </div>
      </div>
    </>
  );
}
