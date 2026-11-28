import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/components/site/head";
import { PageHeader, Section } from "@/components/site/Section";
import { education, skills } from "@/content/education";

export const Route = createFileRoute("/education")({
  head: () =>
    pageHead({
      title: "Education & Skills",
      description:
        "Education of Ahmed Shadman Rafid (University of Oulu, Jahangirnagar University, MIST) and skills in epidemiological methods, statistics, and data science.",
      path: "/education",
    }),
  component: EducationPage,
});

function EducationPage() {
  return (
    <>
      <PageHeader
        title="Education & Skills"
        lede="Degrees in epidemiology, applied statistics, and environmental engineering, and the methods and tools I work with."
      />
      <div className="container-content">
        <Section id="education" title="Education">
          <ul className="divide-y">
            {education.map((d) => (
              <li key={d.institution} className="grid gap-2 py-6 md:grid-cols-[11rem_1fr] md:gap-8">
                <div className="text-sm text-muted-foreground">
                  <p className="font-medium">{d.period}</p>
                  <p>{d.location}</p>
                </div>
                <div>
                  <h3 className="font-sans text-base font-semibold">
                    {d.url ? (
                      <a
                        href={d.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-accent"
                      >
                        {d.institution}
                      </a>
                    ) : (
                      d.institution
                    )}
                  </h3>
                  <p className="text-[0.95rem] italic text-muted-foreground">{d.degree}</p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[0.95rem]">
                    {d.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="divide-y">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-2 py-4 md:grid-cols-[14rem_1fr] md:gap-8">
                <dt className="font-sans text-base font-semibold">{s.group}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {s.items.map((it) => (
                      <li key={it} className="tag text-sm">
                        {it}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      </div>
    </>
  );
}
