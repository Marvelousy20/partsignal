export function PageIntro({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description: string;
}) {
  return (
    <div className="container-page pt-14 pb-8">
      <p className="kicker">{kicker}</p>
      <h1 className="display section-title mt-3 max-w-4xl">{title}</h1>
      <p className="measure mt-5 text-lg text-silver">{description}</p>
    </div>
  );
}
