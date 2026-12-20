import { RequestWizard } from "@/components/identify/request-wizard";
import { PageIntro } from "@/components/ui/page-intro";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Identify a part",
  description:
    "Prepare a spare parts request with equipment details, photographs or a manual, then download a summary.",
  path: "/identify",
});

export default function IdentifyPage() {
  return (
    <>
      <PageIntro
        kicker="Identify a part"
        title="Start with what you know."
        description="Add a photograph, equipment description, model number or technical manual. Unknown fields can stay blank. The request stays on this device until you download it."
      />
      <div className="container-page pb-16">
        <RequestWizard />
      </div>
    </>
  );
}
