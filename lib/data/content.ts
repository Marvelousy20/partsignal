export const equipmentCategories = [
  {
    id: "automotive",
    label: "Automotive",
    description: "Cars, vans, motorcycles and light commercial vehicles.",
  },
  {
    id: "generator",
    label: "Generators",
    description: "Standby, portable and industrial generator sets.",
  },
  {
    id: "industrial",
    label: "Industrial machinery",
    description: "Production equipment, motors, pumps and plant machinery.",
  },
  {
    id: "construction",
    label: "Construction equipment",
    description: "Earthmoving, lifting and site machinery.",
  },
  {
    id: "appliance",
    label: "Commercial appliances",
    description: "Hospitality, HVAC and commercial kitchen equipment.",
  },
  {
    id: "other",
    label: "Other equipment",
    description: "Anything else that needs a replacement component.",
  },
] as const;

export function categoryLabel(id: string) {
  return equipmentCategories.find((item) => item.id === id)?.label ?? id;
}

export const workflowSteps = [
  {
    number: "01",
    title: "Show us what you need",
    body: "Add a photo, model number, equipment description or technical manual.",
  },
  {
    number: "02",
    title: "Identify the right component",
    body: "AI researches manufacturer catalogues and technical specifications to propose candidate parts and compatible alternatives.",
  },
  {
    number: "03",
    title: "Compare supplier offers",
    body: "Review quotations, availability, delivery estimates and supporting product details from suppliers.",
  },
  {
    number: "04",
    title: "Purchase and arrange installation",
    body: "Choose an offer and optionally request a qualified technician. Verify safety-critical compatibility before purchase or installation.",
  },
] as const;

export const faqs = [
  {
    question: "What if I do not know the part name?",
    answer:
      "That is the point of PartSignals. You can start with a photograph, a description of the equipment, a model or serial number, or a technical manual. The intended identification process uses those clues to research candidate components.",
  },
  {
    question: "What information helps most?",
    answer:
      "Clear photos of the worn or failed component, the equipment manufacturer and model, any visible markings, and a short description of the symptoms. Manuals and nameplates are useful when you have them. Unknown fields can be left blank.",
  },
  {
    question: "How is compatibility verified?",
    answer:
      "A photograph alone cannot prove fit. Compatibility research is intended to compare manufacturer specifications, dimensions, interfaces and application notes. Safety-critical parts still need qualified verification before purchase or installation.",
  },
  {
    question: "What is the difference between genuine and aftermarket parts?",
    answer:
      "Genuine parts are supplied under the equipment manufacturer's identity. Aftermarket parts are made by other manufacturers and may be equivalent, compatible or unsuitable. Offers should state condition and identity clearly so you can decide with evidence.",
  },
  {
    question: "How do quotes and delivery work?",
    answer:
      "Suppliers provide quotations covering the part, availability, shipping and lead time. Delivery coverage depends on the supplier and destination.",
  },
  {
    question: "Can I arrange installation?",
    answer:
      "The intended service lets you request a qualified technician after you choose an offer. Installation remains optional. Hazardous equipment should only be worked on by people qualified to do so.",
  },
] as const;

export const principles = [
  {
    title: "Evidence before certainty",
    body: "Candidate parts should be supported by photographs, markings, manuals and manufacturer references. Uncertainty stays visible.",
  },
  {
    title: "Transparent offers",
    body: "Quotations should show what is being offered, in what condition, at what price, and on what delivery terms.",
  },
  {
    title: "Qualified verification",
    body: "Safety-critical compatibility is confirmed by a qualified person, not by a visual match or an automated suggestion.",
  },
  {
    title: "Customer control",
    body: "You decide what to share, which offer to accept, and whether installation is needed. Identification is a research aid, not a purchase instruction.",
  },
] as const;
