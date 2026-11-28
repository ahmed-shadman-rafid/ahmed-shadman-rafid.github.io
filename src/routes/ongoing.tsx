import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/components/site/head";
import { PageHeader, Section } from "@/components/site/Section";
import { OngoingCard } from "@/components/site/OngoingCard";
import { inPreparation, underReview } from "@/content/ongoing";

export const Route = createFileRoute("/ongoing")({
  head: () =>
    pageHead({
      title: "Ongoing Work",
      description:
        "Work in progress by Ahmed Shadman Rafid, including a Master's thesis in the EU-funded TRIGGER project on ambient temperature and cardiovascular hospitalisations.",
      path: "/ongoing",
    }),
  component: OngoingPage,
});

function OngoingPage() {
  return (
    <>
      <PageHeader
        title="Ongoing Work"
        lede="Manuscripts under review and projects in progress. Status reflects the current stage of each project and is updated as it moves forward."
      />
      <div className="container-content">
        {underReview.length > 0 && (
          <Section id="under-review" title="Under Review">
            <div className="space-y-4">
              {underReview.map((o) => (
                <OngoingCard key={o.id} item={o} />
              ))}
            </div>
          </Section>
        )}
        {inPreparation.length > 0 && (
          <Section id="in-preparation" title="In Progress">
            <div className="space-y-4">
              {inPreparation.map((o) => (
                <OngoingCard key={o.id} item={o} />
              ))}
            </div>
          </Section>
        )}
      </div>
    </>
  );
}
