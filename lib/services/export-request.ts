import { categoryLabel } from "@/lib/data/content";
import type { Enquiry, IdentificationRequest } from "@/lib/domain/types";

export function formatRequestSummary(request: IdentificationRequest) {
  const attachments =
    request.attachments.length === 0
      ? "None attached"
      : request.attachments
          .map((file) => `- ${file.name} (${file.kind}, ${file.type || "unknown type"})`)
          .join("\n");

  return [
    "PartSignals request summary",
    `Reference: ${request.id}`,
    "",
    "Equipment",
    `Category: ${categoryLabel(request.category)}`,
    `Manufacturer: ${request.manufacturer || "Not provided"}`,
    `Model: ${request.model || "Not provided"}`,
    `Serial: ${request.serial || "Not provided"}`,
    `Units: ${request.unitSystem}`,
    "",
    "Component",
    `Description: ${request.description || "Not provided"}`,
    `Symptoms: ${request.symptoms || "Not provided"}`,
    "",
    "Attachments listed by filename only. Files stay on this device.",
    attachments,
    "",
    "Delivery",
    `Country: ${request.country}`,
    `Destination: ${request.destination}`,
    `Urgency: ${
      request.urgency === "soon"
        ? "Needed soon"
        : request.urgency === "emergency"
          ? "Emergency"
          : "Standard"
    }`,
    "",
    "Contact",
    `Name: ${request.contactName}`,
    `Email: ${request.contactEmail}`,
    `Phone: ${request.contactPhone || "Not provided"}`,
    `Preference: ${request.contactPreference}`,
    "",
    "This summary was prepared on your device. Identification, quotation and purchase services are not completed through this download.",
  ].join("\n");
}

export function formatEnquiry(enquiry: Enquiry) {
  const extra = enquiry.extra
    ? Object.entries(enquiry.extra)
        .map(([key, value]) => `${key}: ${value || "Not provided"}`)
        .join("\n")
    : "";

  return [
    "PartSignals enquiry",
    `Reference: ${enquiry.id}`,
    `Type: ${enquiry.kind}`,
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Company: ${enquiry.company || "Not provided"}`,
    extra,
    "",
    "Message",
    enquiry.message,
    "",
    "This enquiry was prepared on your device.",
  ]
    .filter((line) => line !== "")
    .join("\n");
}
