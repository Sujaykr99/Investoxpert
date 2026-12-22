import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  filterProjects,
  markets,
  type Project,
  type Query,
} from "@/data/projects";
import { Photo, Contact, Heading } from "./Shared";
import Dialog from "./Dialog";

function PropertyCard({ project: p }: { project: Project }) {
  return (
    <article className="card property">
      <div className="landscape">
        <Photo name={"home" + p.id} alt={p.tag + " · " + p.builder} />
      </div>
      <div className="body">
        <h3>{p.name}</h3>
        <p>{p.location}</p>
        <p>
          <b>₹ {p.price}*</b> Onwards
        </p>
        <small>{p.beds} BHK residences</small>
        <div className="score">
          <small>Possession: {p.possession}</small>
          <span>Increment Score : {p.score}/10</span>
        </div>
        <Dialog
          title={p.name}
          className="button"
          trigger={
            <>
              View Details <ArrowRight size={16} />
            </>
          }
        >
          <div className="landscape">
            <Photo name={"home" + p.id} alt={p.builder} />
          </div>
          <p>
            {p.builder} · {p.location}
          </p>
          <p>
            {p.beds} BHK residences from ₹ {p.price}*
          </p>
          <p>
            Expected possession in {p.possession}. Confirm current pricing and
            availability with an advisor.
          </p>
          <Contact
            label="Request a site visit"
            subject={"Site visit for " + p.name}
          />
        </Dialog>
      </div>
    </article>
  );
}

export async function Projects({ query }: { query: Promise<Query> }) {
  const { results, q, mode, type, filter } = filterProjects(await query);
  const selected = [
    q,
    mode === "Rent" ? mode : "",
    type === "Commercial" ? type : "",
  ]
    .filter(Boolean)
    .join(" · ");
  return (
    <section className="wrap section projects" id="projects">
      <div className="sectionTop">
        <div className="heading">
          <p className="eyebrow">Feature Projects</p>
          <h2>
            Featured Projects {selected ? "· " + selected : "in Gurgaon"}{" "}
            <a href="#markets" aria-label="Explore cities">
              ▼
            </a>
          </h2>
          <p>
            {mode === "AI"
              ? "Keyword matches in our sample listings."
              : "Curated opportunities matching your search."}
          </p>
        </div>
        <nav aria-label="Project filters">
          {[
            "Newest",
            "Highest ROI",
            "Luxury",
            "Ready To Move",
            "Under construction",
          ].map((item) => (
            <a
              key={item}
              aria-current={filter === item ? "true" : undefined}
              href={
                "/?" +
                new URLSearchParams({ q, mode, type, filter: item }) +
                "#projects"
              }
            >
              {item}
            </a>
          ))}
          <Link href="/#projects" className="more">
            View All Projects <ArrowRight size={16} />
          </Link>
        </nav>
      </div>
      {results.length ? (
        <div className="grid four">
          {results.map((p) => (
            <PropertyCard key={p.id} project={p} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h3>No matching projects in this collection</h3>
          <p>Ask our team about availability or clear your filters.</p>
          <Link className="more" href="/#projects">
            Show all projects →
          </Link>{" "}
          <Contact />
        </div>
      )}
    </section>
  );
}
export function Markets() {
  return (
    <section className="wrap section" id="markets">
      <div className="sectionTop">
        <Heading
          label="Explore Market"
          title="Fastest Growing Real Estate Markets in India"
        />
        <p>
          Explore high potential cities driving India’s real estate growth and
          investment returns.
        </p>
      </div>
      <div className="grid markets">
        {markets.map(([city, price], i) => (
          <article className="card" key={city}>
            <div className="landscape">
              <Photo name={"city" + i} />
            </div>
            <div className="body">
              <h3>{city}</h3>
              <p>
                Avg Price　<strong>₹ {price}/</strong> sq. ft.
              </p>
              <a href={"/?q=" + city + "#projects"}>
                Explore {city}
                <ArrowRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
