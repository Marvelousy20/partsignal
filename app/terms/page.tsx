import Link from "next/link";
import { site } from "@/lib/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "Terms for using the PartSignals website, including identification limitations and qualified verification.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <article className="container-page max-w-3xl py-14">
      <p className="kicker">Terms of Service</p>
      <h1 className="display section-title mt-3">Using PartSignals</h1>
      <div className="mt-8 space-y-8 text-silver">
        <section>
          <h2 className="display text-2xl text-paper">Authorized use</h2>
          <p className="mt-3">
            You may use this website to learn about PartSignals, prepare request
            summaries and download enquiry files. You may not misuse the site, attempt
            to disrupt it, or submit information you do not have the right to share.
          </p>
        </section>
        <section>
          <h2 className="display text-2xl text-paper">Identification limitations</h2>
          <p className="mt-3">
            PartSignals is designed to help identify spare parts from photographs,
            descriptions, model numbers and manuals. A photograph cannot guarantee exact
            identification, authenticity or compatibility. Candidate parts, when
            available, are research aids.
          </p>
        </section>
        <section>
          <h2 className="display text-2xl text-paper">Qualified verification</h2>
          <p className="mt-3">
            Safety-critical parts and hazardous equipment require verification by a
            qualified person before purchase, installation or return to service. This
            website does not provide repair instructions.
          </p>
        </section>
        <section>
          <h2 className="display text-2xl text-paper">Supplier offers and third parties</h2>
          <p className="mt-3">
            Supplier quotations, delivery and installation, when offered, are provided by
            third parties under their own terms. This website does not complete
            purchases, take payment or book technicians.
          </p>
        </section>
        <section>
          <h2 className="display text-2xl text-paper">Purchases, returns and warranty</h2>
          <p className="mt-3">
            No purchase is formed by downloading a request summary. If a purchase is
            offered, the supplier&apos;s price, condition, warranty, returns and delivery
            terms apply to that offer.
          </p>
        </section>
        <section>
          <h2 className="display text-2xl text-paper">Intellectual property</h2>
          <p className="mt-3">
            The PartSignals name, site design and original materials belong to PartSignals.
            You keep rights in the photographs, manuals and descriptions you provide.
          </p>
        </section>
        <section>
          <h2 className="display text-2xl text-paper">Liability</h2>
          <p className="mt-3">
            The website is provided as an information and request-preparation service.
            You remain responsible for equipment decisions, including whether a part is
            suitable and safe to install.
          </p>
        </section>
        <section>
          <h2 className="display text-2xl text-paper">Contact</h2>
          <p className="mt-3">
            Questions about these terms can be sent to{" "}
            <a href={`mailto:${site.email}`} className="text-acid">
              {site.email}
            </a>{" "}
            or prepared on the{" "}
            <Link href="/contact" className="text-acid">
              contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
