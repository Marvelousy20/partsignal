import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page section">
      <p className="kicker">404</p>
      <h1 className="display section-title mt-3">This page is not on the bench.</h1>
      <p className="measure mt-4 text-silver">
        The address may have changed, or the page may never have existed.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Back to home
        </Link>
        <Link href="/identify" className="btn btn-secondary">
          Identify a part
        </Link>
      </div>
    </div>
  );
}
