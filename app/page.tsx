import { Suspense } from "react";
import Hero from "@/components/Hero";
import { Projects, Markets } from "@/components/Projects";
import { Coverage, Stories, Events } from "@/components/Galleries";
import { Benefits, Offices, Journey } from "@/components/Company";
import { ContactSection, Footer } from "@/components/ContactSection";

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <>
      <main>
        <Hero />
        {/* URL filters are resolved on the server for each request. */}
        <Suspense
          fallback={
            <section className="wrap section" id="projects">
              Loading projects…
            </section>
          }
        >
          <Projects query={searchParams} />
        </Suspense>
        <Markets />
        <Coverage />
        <Coverage recognition />
        <Benefits />
        <Offices />
        <Stories />
        <Events />
        <Journey />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
