import Link from "next/link";
import { site } from "@/lib/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How PartSignals handles information entered on this website, including local request summaries and downloaded enquiries.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <article className="container-page max-w-3xl py-14">
      <p className="kicker">Privacy Policy</p>
      <h1 className="display section-title mt-3">How this website handles information</h1>
      <div className="mt-8 space-y-8 text-silver">
        <section>
          <h2 className="display text-2xl text-paper">Information you provide</h2>
          <p className="mt-3">
            Request forms may collect equipment category, manufacturer, model, serial
            number, unit preference, component description, symptoms, country, delivery
            destination, urgency and contact details. Enquiry forms may collect name,
            email, optional company, enquiry type and message. Supplier and technician
            forms also collect categories, regions, catalogue capabilities, trade and
            qualifications.
          </p>
        </section>
        <section>
          <h2 className="display text-2xl text-paper">Files</h2>
          <p className="mt-3">
            Photographs and manuals selected in the request form stay in your browser.
            They are used to show local thumbnails and filenames. They are not uploaded
            by this website, and they are not stored after you leave or refresh the page.
          </p>
        </section>
        <section>
          <h2 className="display text-2xl text-paper">Purpose</h2>
          <p className="mt-3">
            Information is used to prepare a request or enquiry summary that you can
            download, and to keep a local list of request summaries you choose to save
            on this device.
          </p>
        </section>
        <section>
          <h2 className="display text-2xl text-paper">Local browser storage</h2>
          <p className="mt-3">
            If you download a request summary, a copy of the typed request details is
            stored in this browser so you can review it later on the Your requests page.
            Attachment files are not stored. You can delete individual requests or clear
            the list from that page. Clearing site data in your browser also removes it.
          </p>
        </section>
        <section>
          <h2 className="display text-2xl text-paper">Hosting and sharing</h2>
          <p className="mt-3">
            The website is delivered by the hosting provider that serves these pages.
            Form contents are not sent to PartSignals through this website. Downloaded
            files remain under your control. If you later send a downloaded summary to
            someone else, that sharing is your decision.
          </p>
        </section>
        <section>
          <h2 className="display text-2xl text-paper">Retention and rights</h2>
          <p className="mt-3">
            Local request summaries remain until you delete them. Enquiry files stay on
            your device unless you choose to share them.
          </p>
        </section>
        <section>
          <h2 className="display text-2xl text-paper">Contact</h2>
          <p className="mt-3">
            Privacy questions can be sent to{" "}
            <a href={`mailto:${site.email}`} className="text-acid">
              {site.email}
            </a>{" "}
            or prepared on the{" "}
            <Link href="/contact" className="text-acid">
              contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
