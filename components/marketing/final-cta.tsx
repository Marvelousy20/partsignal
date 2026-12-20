import Link from "next/link";

export function FinalCta({
  title = "Start with what you can see.",
  body = "A photograph, a model number or a short description is enough to prepare a request.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="section">
      <div className="container-page panel relative overflow-hidden px-6 py-12 md:px-12">
        <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_70%_40%,rgba(217,250,86,0.12),transparent_55%)]" />
        <div className="relative max-w-2xl">
          <p className="kicker">Next step</p>
          <h2 className="display section-title mt-3">{title}</h2>
          <p className="mt-4 text-silver">{body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/identify" className="btn btn-primary">
              Identify a part
            </Link>
            <Link href="/how-it-works" className="btn btn-secondary">
              How it works
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
