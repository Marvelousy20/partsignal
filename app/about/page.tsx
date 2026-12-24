import Image from "next/image";
import { FinalCta } from "@/components/marketing/final-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { principles } from "@/lib/data/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "PartSignals is built around a simple idea: finding a replacement part should not require knowing its exact name.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageIntro
        kicker="About us"
        title="Finding a replacement part should not require knowing its exact name."
        description="PartSignals is built around a simple idea: finding a replacement part should not require knowing its exact name. Our mission is to make equipment maintenance and spare parts sourcing easier through intelligent identification, transparent comparisons and informed purchasing decisions. We bring the identification and sourcing journey together for individuals and businesses across industries."
      />
      <section className="container-page pb-8">
        <div className="overflow-hidden rounded-[16px] border border-line">
          <Image
            src="/images/about-workbench.webp"
            alt="Workshop bench with unlabeled spare parts, a caliper and a technical drawing"
            width={1280}
            height={720}
            className="h-auto w-full object-cover"
          />
        </div>
      </section>
      <section className="section">
        <div className="container-page">
          <p className="kicker">Principles</p>
          <h2 className="display section-title mt-3">How decisions should be made.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {principles.map((principle) => (
              <article key={principle.title} className="panel p-6">
                <h3 className="display text-2xl">{principle.title}</h3>
                <p className="mt-3 text-silver">{principle.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
