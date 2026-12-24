import Link from "next/link";
import { FinalCta } from "@/components/marketing/final-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { workflowSteps } from "@/lib/data/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "How it works",
  description:
    "See the intended PartSignals workflow: show the equipment, research the component, compare supplier offers, then purchase and arrange installation.",
  path: "/how-it-works",
});

export default function HowItWorksPage() {
  return (
    <>
      <PageIntro
        kicker="How it works"
        title="A sourcing path that starts with the machine, not the catalogue."
        description="PartSignals is designed for the moment a part fails and the name is unknown. The workflow below is the product vision."
      />
      <section className="container-page pb-8">
        <div className="grid gap-4">
          {workflowSteps.map((step) => (
            <article key={step.number} className="panel grid gap-4 p-6 md:grid-cols-[120px_1fr]">
              <p className="tech-label">{step.number}</p>
              <div>
                <h2 className="display text-3xl">{step.title}</h2>
                <p className="mt-3 max-w-3xl text-silver">{step.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <article className="panel p-6">
            <p className="kicker">Conventional catalogue</p>
            <h2 className="display mt-3 text-3xl">Search by a name you already know.</h2>
            <p className="mt-4 text-silver">
              Markets and catalogues work well when the part number, drawing or exact
              description is already in hand. They slow down when the only evidence is a
              failed component and a machine that has stopped.
            </p>
          </article>
          <article className="rounded-[12px] border border-acid/40 bg-graphite p-6">
            <p className="kicker">Identification-led sourcing</p>
            <h2 className="display mt-3 text-3xl">Search from evidence.</h2>
            <p className="mt-4 text-silver">
              The intended service researches manufacturer specifications, proposes
              candidate parts and compatible alternatives, then gathers supplier offers.
              A photo is a starting clue, not proof of fit.
            </p>
          </article>
        </div>
        <div className="container-page mt-10">
          <Link href="/identify" className="btn btn-primary">
            Prepare a request
          </Link>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
