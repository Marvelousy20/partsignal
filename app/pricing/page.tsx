import Link from "next/link";
import { PageIntro } from "@/components/ui/page-intro";
import { formatUsd, pricing } from "@/lib/config/pricing";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Pricing",
  description:
    "PartSignals pricing in USD: standard requests, emergency sourcing, supplier membership and business equipment management.",
  path: "/pricing",
});

const plans = [
  {
    name: "Standard request",
    price: formatUsd(pricing.standardRequest),
    cadence: "per request",
    audience: "Customers",
    points: [
      "Prepare an identification and sourcing request",
      "Include photos, manuals, model numbers and destination",
      "Download a request summary",
    ],
    href: "/identify",
    cta: "Prepare a request",
  },
  {
    name: "Emergency sourcing",
    price: `From ${formatUsd(pricing.emergencySourcingFrom)}`,
    cadence: "per request",
    audience: "Customers",
    points: [
      "Intended for urgent downtime situations",
      "Priority handling for urgent downtime",
      "Supplier quotations still determine part and shipping costs",
    ],
    href: "/contact",
    cta: "Enquire about emergency sourcing",
  },
  {
    name: "Supplier membership",
    price: formatUsd(pricing.supplierMembershipMonthly),
    cadence: "per month",
    audience: "Suppliers",
    points: [
      "Intended access to structured buyer requests",
      "Categories and regions you choose to serve",
      "Quotations remain yours to price",
    ],
    href: "/suppliers",
    cta: "Supplier enquiry",
  },
  {
    name: "Business equipment management",
    price: formatUsd(pricing.businessManagementMonthly),
    cadence: "per month",
    audience: "Businesses",
    points: [
      "Intended for fleets, plants and facilities teams",
      "Repeat sourcing across known equipment",
      "A record of equipment and repeat sourcing needs",
    ],
    href: "/contact",
    cta: "Enquire for business",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageIntro
        kicker="Pricing"
        title="Occasional buyers are not asked to subscribe."
        description="Figures are shown in USD. Supplier quotations determine the actual cost of parts, shipping and installation. Purchase and technician commissions are charged under disclosed commercial terms."
      />
      <section className="container-page grid gap-4 pb-8 md:grid-cols-2">
        {plans.map((plan) => (
          <article key={plan.name} className="panel flex flex-col p-6">
            <p className="kicker">{plan.audience}</p>
            <h2 className="display mt-3 text-3xl">{plan.name}</h2>
            <p className="display mt-4 text-4xl">
              {plan.price}
              <span className="ml-2 font-sans text-base font-medium text-silver">
                {plan.cadence}
              </span>
            </p>
            <ul className="mt-5 space-y-2 text-silver">
              {plan.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Link href={plan.href} className="btn btn-primary mt-8 self-start">
              {plan.cta}
            </Link>
          </article>
        ))}
      </section>
      <section className="section">
        <div className="container-page panel p-6 md:p-8">
          <h2 className="display text-3xl">What the prices cover</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <p className="text-silver">
              {`A standard identification and sourcing request is ${formatUsd(pricing.standardRequest)}. Emergency sourcing starts from ${formatUsd(pricing.emergencySourcingFrom)} per request.`}
            </p>
            <p className="text-silver">
              Supplier membership is {formatUsd(pricing.supplierMembershipMonthly)} per
              month. Business equipment management is{" "}
              {formatUsd(pricing.businessManagementMonthly)} per month.
            </p>
            <p className="text-silver">
              Payment and service delivery are arranged by enquiry. Prices are listed in
              USD.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
