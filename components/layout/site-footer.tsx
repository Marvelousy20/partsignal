import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { footerNav, site } from "@/lib/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-graphite">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-silver">
            Identification-led spare parts research for people who know the equipment,
            even when they do not know the component name.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 inline-block text-acid no-underline hover:text-paper"
          >
            {site.email}
          </a>
        </div>
        <FooterColumn title="Product" items={footerNav.product} />
        <FooterColumn title="Company" items={footerNav.company} />
        <FooterColumn title="Legal" items={footerNav.legal} />
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-5 text-sm text-silver sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.name}</p>
          <p>Safety-critical parts require qualified verification.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: readonly { href: string; label: string }[];
}) {
  return (
    <div>
      <p className="kicker mb-4">{title}</p>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-silver no-underline hover:text-paper">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
