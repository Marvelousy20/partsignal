import Image from "next/image";
import Link from "next/link";
import {
  Camera,
  Factory,
  Fan,
  HardHat,
  Search,
  Truck,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import { FinalCta } from "@/components/marketing/final-cta";
import { FaqList } from "@/components/ui/faq";
import { faqs, workflowSteps } from "@/lib/data/content";
import { formatUsd, pricing } from "@/lib/config/pricing";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "PartSignals",
  description:
    "Find the right spare part even when you do not know its name. Start with a photo, equipment description, model number or technical manual.",
  path: "/",
});

const categories = [
  { href: "/industries#automotive", label: "Automotive", icon: Truck },
  { href: "/industries#generators", label: "Generators", icon: Fan },
  { href: "/industries#machinery", label: "Machinery", icon: Factory },
  { href: "/industries#construction", label: "Construction", icon: HardHat },
  { href: "/industries#appliances", label: "Appliances", icon: UtensilsCrossed },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="container-page grid items-center gap-10 py-12 lg:grid-cols-12 lg:py-16">
          <div className="reveal lg:col-span-7">
            <p className="kicker">Industrial identification · sourcing research</p>
            <h1 className="display hero-title mt-4">
              Find the right part. Even when you don&apos;t know its name.
            </h1>
            <p className="measure mt-6 text-lg text-silver">
              Upload a photo, describe your equipment or enter a model number. Discover
              how AI-powered identification, compatibility research and supplier sourcing
              can simplify finding replacement parts.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/identify" className="btn btn-primary">
                Identify a part
              </Link>
              <Link href="/how-it-works" className="btn btn-secondary">
                How it works
              </Link>
            </div>
            <Link
              href="/identify"
              className="mt-6 inline-flex items-center gap-3 rounded-xl border border-dashed border-line bg-graphite/70 px-4 py-3 text-sm text-silver no-underline hover:border-acid hover:text-paper"
            >
              <Camera size={18} className="text-acid" />
              Add a photograph or manual
            </Link>
          </div>
          <div className="relative lg:col-span-5">
            <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(114,150,255,0.18),transparent_68%)]" />
            <div className="relative overflow-hidden rounded-[18px] border border-line bg-graphite">
              <Image
                src="/images/hero-alternator.webp"
                alt="Isolated automotive alternator photographed as a mechanical component"
                width={1152}
                height={864}
                priority
                className="h-auto w-full object-cover"
              />
              <Callout className="left-4 top-6" label="Model reference" />
              <Callout className="right-4 top-1/3" label="Component details" />
              <Callout className="bottom-6 left-8" label="Compatibility research" />
            </div>
          </div>
        </div>
        <svg
          className="block w-full text-graphite"
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0 42c180 48 360 48 540 18s360-54 540-36 240 48 360 42V90H0V42Z"
          />
        </svg>
      </section>

      <section className="bg-graphite">
        <div className="container-page grid gap-3 py-8 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category) => (
            <Link
              key={category.label}
              href={category.href}
              className="flex items-center gap-3 rounded-xl border border-line px-4 py-4 text-paper no-underline hover:border-acid"
            >
              <category.icon size={18} className="text-acid" />
              <span>{category.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <p className="kicker">Product vision</p>
          <h2 className="display section-title mt-3 max-w-3xl">
            From an unknown component to a sourced replacement.
          </h2>
          <p className="measure mt-4 text-silver">
            This is the intended PartSignals workflow: identify the component, compare
            suitable replacements, then purchase with qualified verification where it
            matters.
          </p>
          <ol className="relative mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <svg
              className="pointer-events-none absolute left-0 right-0 top-8 hidden h-8 w-full xl:block"
              viewBox="0 0 1000 32"
              aria-hidden="true"
            >
              <path
                className="trace-line"
                d="M40 16 H960"
                fill="none"
                stroke="#7296FF"
                strokeWidth="1.5"
              />
            </svg>
            {workflowSteps.map((step, index) => (
              <li key={step.number} className="panel relative p-5">
                <span
                  className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full ${
                    index % 2 === 0 ? "bg-acid text-ink" : "bg-cobalt text-ink"
                  }`}
                >
                  {index === 0 ? <Camera size={18} /> : null}
                  {index === 1 ? <Search size={18} /> : null}
                  {index === 2 ? <Wrench size={18} /> : null}
                  {index === 3 ? <Truck size={18} /> : null}
                </span>
                <p className="tech-label">{step.number}</p>
                <h3 className="display mt-2 text-2xl">{step.title}</h3>
                <p className="mt-3 text-silver">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-graphite">
        <div className="container-page grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[16px] border border-line">
              <Image
                src="/images/worn-bearing.webp"
                alt="Worn ball bearing with grease and surface scoring on a workshop bench"
                width={1152}
                height={864}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="kicker">Identification-led sourcing</p>
            <h2 className="display section-title mt-3">
              You don&apos;t need to know the part name.
            </h2>
            <p className="mt-5 text-silver">
              A conventional catalogue starts with a part number or a name you may not
              have. PartSignals starts with the equipment in front of you: a worn
              component, a symptom, a model plate or a page from a manual.
            </p>
            <ol className="mt-8 space-y-4">
              {[
                "Capture what you can see and measure.",
                "Research candidate parts against manufacturer information.",
                "Compare suitable replacements before you buy.",
              ].map((item, index) => (
                <li key={item} className="flex gap-4">
                  <span className="tech-label mt-1">0{index + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <p className="kicker">Equipment</p>
          <h2 className="display section-title mt-3">Built around real machines.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-12">
            <MosaicCard
              className="md:col-span-7"
              href="/industries#automotive"
              src="/images/industry-automotive.webp"
              alt="Automotive engine bay with belts, pulleys and an alternator"
              label="Automotive"
              width={1152}
              height={864}
            />
            <MosaicCard
              className="md:col-span-5"
              href="/industries#generators"
              src="/images/industry-generator.webp"
              alt="Industrial diesel generator installed in a plant room"
              label="Generators"
              width={1152}
              height={864}
            />
            <MosaicCard
              className="md:col-span-4"
              href="/industries#machinery"
              src="/images/mosaic-gear.webp"
              alt="Precision gear and shaft assembly"
              label="Machinery"
              width={1024}
              height={1024}
            />
            <MosaicCard
              className="md:col-span-4"
              href="/industries#construction"
              src="/images/industry-construction.webp"
              alt="Construction equipment hydraulic arm and cylinder"
              label="Construction"
              width={1152}
              height={864}
            />
            <MosaicCard
              className="md:col-span-4"
              href="/industries#appliances"
              src="/images/industry-appliance.webp"
              alt="Commercial appliance interior with motor and fan assembly"
              label="Appliances"
              width={1152}
              height={864}
            />
          </div>
        </div>
      </section>

      <section className="section bg-graphite">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <article className="panel overflow-hidden">
            <Image
              src="/images/mosaic-hydraulic.webp"
              alt="Hydraulic pump assembly photographed on a dark surface"
              width={1024}
              height={1024}
              className="h-56 w-full object-cover"
            />
            <div className="p-6">
              <p className="kicker">For suppliers</p>
              <h2 className="display mt-3 text-3xl">Receive clearer requests.</h2>
              <p className="mt-3 text-silver">
                Buyers often arrive without a part number. Supplier membership is intended
                to bring structured requests, categories and regions into one place.
              </p>
              <Link href="/suppliers" className="btn btn-secondary mt-6">
                Supplier details
              </Link>
            </div>
          </article>
          <article className="flex flex-col justify-between rounded-[12px] border border-acid/40 bg-ink p-6 md:p-8">
            <div>
              <p className="kicker">For businesses</p>
              <h2 className="display mt-3 text-3xl">Keep equipment moving.</h2>
              <p className="mt-3 text-silver">
                Fleets, plants, hotels and workshops can prepare sourcing requests for
                recurring equipment across known machines.
              </p>
            </div>
            <Link href="/pricing" className="btn btn-primary mt-8 self-start">
              See commercial options
            </Link>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="kicker">Pricing</p>
              <h2 className="display section-title mt-3">Simple request and membership pricing.</h2>
            </div>
            <Link href="/pricing" className="text-acid no-underline">
              Full pricing
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <PriceTile
              title="Standard request"
              price={formatUsd(pricing.standardRequest)}
              detail="Identification and sourcing request"
            />
            <PriceTile
              title="Emergency sourcing"
              price={`From ${formatUsd(pricing.emergencySourcingFrom)}`}
              detail="Per premium request"
            />
            <PriceTile
              title="Supplier membership"
              price={`${formatUsd(pricing.supplierMembershipMonthly)}/month`}
              detail="For component suppliers"
            />
          </div>
        </div>
      </section>

      <section className="section bg-graphite">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="kicker">Questions</p>
            <h2 className="display section-title mt-3">Straight answers.</h2>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}

function Callout({ className, label }: { className: string; label: string }) {
  return (
    <span
      className={`absolute rounded-md border border-cobalt/40 bg-ink/80 px-2 py-1 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-cobalt ${className}`}
    >
      {label}
    </span>
  );
}

function MosaicCard({
  className,
  href,
  src,
  alt,
  label,
  width,
  height,
}: {
  className: string;
  href: string;
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
}) {
  return (
    <Link
      href={href}
      className={`group relative block overflow-hidden rounded-[14px] border border-line ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="h-64 w-full object-cover transition duration-500 group-hover:scale-[1.03] md:h-72"
      />
      <span className="absolute bottom-4 left-4 rounded-md bg-ink/80 px-3 py-1 text-sm">
        {label}
      </span>
    </Link>
  );
}

function PriceTile({
  title,
  price,
  detail,
}: {
  title: string;
  price: string;
  detail: string;
}) {
  return (
    <article className="panel p-5">
      <p className="text-silver">{title}</p>
      <p className="display mt-2 text-3xl">{price}</p>
      <p className="mt-2 text-sm text-silver">{detail}</p>
    </article>
  );
}
