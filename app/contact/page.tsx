import { EnquiryForm } from "@/components/forms/enquiry-form";
import { PageIntro } from "@/components/ui/page-intro";
import { site } from "@/lib/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Tell PartSignals what you need: help finding a part, supplying components or arranging business sourcing.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageIntro
        kicker="Contact us"
        title="Tell us what you need."
        description="Need help finding a part, supplying components or arranging business sourcing? Tell us what you need."
      />
      <section className="container-page grid gap-8 pb-16 lg:grid-cols-2">
        <div>
          <h2 className="display text-3xl">Enquiries</h2>
          <p className="mt-4 text-silver">
            Email{" "}
            <a href={`mailto:${site.email}`} className="text-acid no-underline hover:text-paper">
              {site.email}
            </a>{" "}
            or use the form for part requests, supplier interest, technician interest,
            business sourcing or privacy questions. Include the equipment type and
            destination when the question is about a specific part.
          </p>
          <ul className="mt-6 space-y-3 text-silver">
            <li>Part identification and sourcing questions</li>
            <li>Supplier and technician interest</li>
            <li>Business equipment sourcing</li>
            <li>Privacy requests</li>
          </ul>
        </div>
        <EnquiryForm
          kind="general"
          submitLabel="Download enquiry"
          extraFields={[
            {
              name: "enquiryType",
              label: "Enquiry type",
              required: true,
              options: [
                "Finding a part",
                "Supplying components",
                "Technician interest",
                "Business sourcing",
                "Pricing",
                "Privacy",
              ],
            },
          ]}
        />
      </section>
    </>
  );
}
