export type EquipmentCategory =
  | "automotive"
  | "generator"
  | "industrial"
  | "construction"
  | "appliance"
  | "other";

export type UnitSystem = "metric" | "imperial";

export type Urgency = "standard" | "soon" | "emergency";

export type ContactPreference = "email" | "phone" | "either";

export type RequestAttachment = {
  id: string;
  name: string;
  type: string;
  size: number;
  kind: "photo" | "manual" | "other";
};

export type IdentificationRequest = {
  id: string;
  createdAt: string;
  category: EquipmentCategory;
  manufacturer: string;
  model: string;
  serial: string;
  unitSystem: UnitSystem;
  description: string;
  symptoms: string;
  attachments: RequestAttachment[];
  country: string;
  destination: string;
  urgency: Urgency;
  contactPreference: ContactPreference;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
};

export type EvidenceReference = {
  label: string;
  source: string;
};

export type CandidatePart = {
  id: string;
  name: string;
  manufacturerPartNumber?: string;
  manufacturer?: string;
  evidence: EvidenceReference[];
  uncertainty: string;
  compatibilityNotes: string[];
};

export type AlternativePart = {
  id: string;
  name: string;
  relationship: "compatible" | "possible" | "unconfirmed";
  notes: string;
};

export type SupplierQuote = {
  id: string;
  supplierName: string;
  partNumber: string;
  condition: "new" | "remanufactured" | "used" | "unspecified";
  unitPrice: number;
  currency: string;
  stockTimestamp?: string;
  leadTime?: string;
  shipping?: string;
  warranty?: string;
};

export type OrderStatus =
  | "draft"
  | "quoted"
  | "purchased"
  | "shipped"
  | "delivered"
  | "cancelled";

export type InstallationStatus =
  | "not-requested"
  | "requested"
  | "scheduled"
  | "completed";

export type EnquiryKind =
  | "general"
  | "part-request"
  | "supplier"
  | "technician"
  | "business"
  | "pricing"
  | "privacy";

export type Enquiry = {
  id: string;
  createdAt: string;
  kind: EnquiryKind;
  name: string;
  email: string;
  company?: string;
  message: string;
  extra?: Record<string, string>;
};
