import { RequestHistory } from "@/components/requests/request-history";
import { PageIntro } from "@/components/ui/page-intro";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Your requests",
  description: "Review spare parts request summaries saved on this device.",
  path: "/requests",
});

export default function RequestsPage() {
  return (
    <>
      <PageIntro
        kicker="Your requests"
        title="Request summaries saved on this device."
        description="This list shows request summaries saved in this browser after you download them. Photographs and manuals stay with the original files on your device."
      />
      <div className="container-page pb-16">
        <RequestHistory />
      </div>
    </>
  );
}
