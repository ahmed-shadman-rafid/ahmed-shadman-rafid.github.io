import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/components/site/head";
import { PageHeader, Section } from "@/components/site/Section";
import { AwardList } from "@/components/site/AwardList";
import { academicDistinctions, competitions } from "@/content/awards";

export const Route = createFileRoute("/awards")({
  head: () =>
    pageHead({
      title: "Awards",
      description:
        "Awards of Ahmed Shadman Rafid, including a Bangladesh Government scholarship and placements in poster and environmental case competitions.",
      path: "/awards",
    }),
  component: AwardsPage,
});

function AwardsPage() {
  return (
    <>
      <PageHeader title="Awards" lede="Scholarships and competition results." />
      <div className="container-content">
        <Section id="academic" title="Scholarships">
          <AwardList items={academicDistinctions} />
        </Section>
        <Section id="competitions" title="Competitions">
          <AwardList items={competitions} />
        </Section>
      </div>
    </>
  );
}
