import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/components/site/head";
import { PageHeader, Section } from "@/components/site/Section";
import { PublicationCard } from "@/components/site/PublicationCard";
import { publications } from "@/content/publications";

export const Route = createFileRoute("/publications")({
  head: () =>
    pageHead({
      title: "Publications",
      description:
        "Conference papers by Ahmed Shadman Rafid on river water quality and rooftop rainwater collection in Bangladesh (ICCC 2019, ICACE-2020).",
      path: "/publications",
    }),
  component: PublicationsPage,
});

function PublicationsPage() {
  const years = [...new Set(publications.map((p) => p.year))].sort((a, b) => b - a);

  return (
    <>
      <PageHeader
        title="Publications"
        lede={
          <>
            Published and accepted peer-reviewed work, newest first. For work in progress, see{" "}
            <Link to="/ongoing" className="link-academic">
              Ongoing Work
            </Link>
            .
          </>
        }
      />
      <div className="container-content">
        <Section
          id="published"
          title="Conference Papers"
          eyebrow="Published · Accepted · To appear"
        >
          <div className="space-y-10">
            {years.map((year) => (
              <div key={year}>
                <h3 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  {year}
                </h3>
                <div className="space-y-4">
                  {publications
                    .filter((p) => p.year === year)
                    .map((p) => (
                      <PublicationCard key={p.id} pub={p} />
                    ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="theses" title="Theses">
          <ul className="max-w-3xl space-y-3 text-[0.98rem]">
            <li>
              <span className="font-medium">
                Ambient temperature and cardiovascular hospitalisations in four European centres
                (CrossCLAVIS)
              </span>
              <span className="text-muted-foreground">
                {" "}
                — Master's thesis, University of Oulu, EU-funded TRIGGER project (in progress).
                Supervisors: Dr Anna Pulakka and Dr Warner van Kersen.
              </span>
            </li>
            <li>
              <span className="font-medium">
                Assessment of Dhaleshwari River water quality due to industrial pollution
              </span>
              <span className="text-muted-foreground">
                {" "}
                — B.Sc. thesis, Military Institute of Science &amp; Technology (MIST), 2018.
              </span>
            </li>
          </ul>
        </Section>
      </div>
    </>
  );
}
