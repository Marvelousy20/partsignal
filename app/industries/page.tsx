import Image from "next/image";
import Link from "next/link";
import { FinalCta } from "@/components/marketing/final-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Industries",
  description:
    "PartSignals is designed for automotive, generators, industrial machinery, construction equipment and commercial appliances.",
  path: "/industries",
});

const industries = [
  {
    id: "automotive",
    title: "Automotive",
    body: "Vehicle owners, mechanics and workshops often face a failed component with worn markings. A photo of the part, the vehicle model and any remaining numbers can start the search.",
    image: "/images/industry-automotive.webp",
    alt: "Automotive engine bay with belts and rotating assemblies",
    width: 1152,
    height: 864,
  },
  {
    id: "generators",
    title: "Generators",
    body: "Standby and portable sets keep homes, clinics and sites running. Filters, sensors, starters and control parts are easier to source when the set model and symptoms are recorded together.",
    image: "/images/industry-generator.webp",
    alt: "Diesel generator set in a plant room",
    width: 1152,
    height: 864,
  },
  {
    id: "machinery",
    title: "Industrial machinery",
    body: "Manufacturing and maintenance teams deal with motors, pumps, bearings and gearboxes. Identification research can connect equipment records with candidate replacements.",
    image: "/images/industry-machinery.webp",
    alt: "Industrial gearbox with exposed shafts and gears",
    width: 1280,
    height: 720,
  },
  {
    id: "construction",
    title: "Construction equipment",
    body: "Hydraulic, undercarriage and engine parts keep machines on site. Downtime is expensive, so requests should capture the machine model, the failed assembly and the delivery location.",
    image: "/images/industry-construction.webp",
    alt: "Excavator hydraulic arm and cylinder on a jobsite",
    width: 1152,
    height: 864,
  },
  {
    id: "appliances",
    title: "Commercial appliances",
    body: "Hotels, restaurants and facilities teams replace motors, fans, valves and heating elements. Clear photos of the appliance plate and the failed part help distinguish similar components.",
    image: "/images/industry-appliance.webp",
    alt: "Commercial appliance motor and fan assembly",
    width: 1152,
    height: 864,
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageIntro
        kicker="Industries"
        title="The same problem appears wherever equipment stops."
        description="PartSignals is designed for vehicle owners, mechanics, fleet operators, generator owners, construction, manufacturing, hospitality and maintenance businesses. Coverage depends on the suppliers and destinations involved in each request."
      />
      <div className="container-page space-y-8 pb-8">
        {industries.map((industry, index) => (
          <article
            key={industry.id}
            id={industry.id}
            className="panel grid overflow-hidden lg:grid-cols-2"
          >
            <Image
              src={industry.image}
              alt={industry.alt}
              width={industry.width}
              height={industry.height}
              className={`h-72 w-full object-cover lg:h-full ${index % 2 === 1 ? "lg:order-2" : ""}`}
            />
            <div className="p-6 md:p-8">
              <p className="kicker">0{index + 1}</p>
              <h2 className="display mt-3 text-3xl">{industry.title}</h2>
              <p className="mt-4 text-silver">{industry.body}</p>
              <Link href="/identify" className="btn btn-secondary mt-6">
                Identify a part
              </Link>
            </div>
          </article>
        ))}
      </div>
      <section className="section">
        <div className="container-page grid gap-4 md:grid-cols-3">
          {[
            ["Fleet operators", "Prepare requests across vehicles without needing every part name in advance."],
            ["Maintenance companies", "Collect photos, model numbers and destinations in one request summary."],
            ["Hospitality and facilities", "Keep commercial equipment documented when a motor, valve or control fails."],
          ].map(([title, body]) => (
            <article key={title} className="panel p-5">
              <h2 className="display text-2xl">{title}</h2>
              <p className="mt-3 text-silver">{body}</p>
            </article>
          ))}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
