import { EnquiryForm } from "@/components/forms/enquiry-form";
import { PageIntro } from "@/components/ui/page-intro";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "For technicians",
  description:
    "Qualified technicians can register interest in installation work connected to spare parts requests.",
  path: "/technicians",
});

export default function TechniciansPage() {
  return (
    <>
      <PageIntro
        kicker="For technicians"
        title="Installation stays with qualified people."
        description="After a part is chosen, customers can request a qualified technician. Share your trade, service region and qualifications."
      />
      <section className="container-page grid gap-8 pb-16 lg:grid-cols-2">
        <div className="panel p-6">
          <h2 className="display text-2xl">Safety remains local</h2>
          <p className="mt-4 text-silver">
            Hazardous equipment should only be inspected or repaired by people qualified
            to do so. PartSignals does not provide repair instructions and does not treat
            automated identification as safety verification.
          </p>
        </div>
        <EnquiryForm
          kind="technician"
          submitLabel="Download technician enquiry"
          extraFields={[
            { name: "trade", label: "Trade", required: true },
            { name: "region", label: "Service region", required: true },
            { name: "qualifications", label: "Qualifications", required: true },
          ]}
        />
      </section>
    </>
  );
}
