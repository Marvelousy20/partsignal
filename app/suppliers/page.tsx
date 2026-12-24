import { EnquiryForm } from "@/components/forms/enquiry-form";
import { PageIntro } from "@/components/ui/page-intro";
import { formatUsd, pricing } from "@/lib/config/pricing";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "For suppliers",
  description:
    "Supplier membership is intended to bring structured spare parts requests to component suppliers.",
  path: "/suppliers",
});

export default function SuppliersPage() {
  return (
    <>
      <PageIntro
        kicker="For suppliers"
        title="Quote against requests that include evidence."
        description="Buyers often cannot name the part. PartSignals is designed to collect photographs, model references, symptoms and delivery destinations so suppliers can quote with more context."
      />
      <section className="container-page grid gap-8 pb-16 lg:grid-cols-2">
        <div className="space-y-5">
          <article className="panel p-5">
            <h2 className="display text-2xl">Intended membership</h2>
            <p className="mt-3 text-silver">
              Supplier membership is {formatUsd(pricing.supplierMembershipMonthly)} per
              month. Membership is arranged by enquiry.
            </p>
          </article>
          <article className="panel p-5">
            <h2 className="display text-2xl">What to include</h2>
            <p className="mt-3 text-silver">
              Company name, categories, regions served, contact details and whether you
              can quote from a catalogue, a photograph or both.
            </p>
          </article>
        </div>
        <EnquiryForm
          kind="supplier"
          submitLabel="Download supplier enquiry"
          extraFields={[
            { name: "categories", label: "Categories", required: true },
            { name: "regions", label: "Regions served", required: true },
            { name: "catalogue", label: "Catalogue capabilities" },
          ]}
          defaultMessage="We supply spare parts and would like to receive structured requests."
        />
      </section>
    </>
  );
}
