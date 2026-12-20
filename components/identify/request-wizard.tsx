"use client";

import { ChangeEvent, DragEvent, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { FileText, Trash2, Upload } from "lucide-react";
import { AvailabilityNote } from "@/components/ui/availability-note";
import { countries } from "@/lib/data/countries";
import { categoryLabel, equipmentCategories } from "@/lib/data/content";
import type {
  ContactPreference,
  EquipmentCategory,
  IdentificationRequest,
  UnitSystem,
  Urgency,
} from "@/lib/domain/types";
import { createId, downloadTextFile } from "@/lib/services/download";
import { formatRequestSummary } from "@/lib/services/export-request";
import { saveRequest } from "@/lib/services/local-store";
import {
  acceptedFileTypes,
  isEmail,
  maxFiles,
  required,
  validateFiles,
} from "@/lib/validation";

type LocalFile = {
  id: string;
  file: File;
  preview?: string;
};

type FormState = {
  category: EquipmentCategory | "";
  manufacturer: string;
  model: string;
  serial: string;
  unitSystem: UnitSystem;
  description: string;
  symptoms: string;
  country: string;
  destination: string;
  urgency: Urgency;
  contactPreference: ContactPreference;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
};

const steps = ["Equipment", "Component", "Evidence", "Delivery", "Review"] as const;

const urgencyLabels: Record<Urgency, string> = {
  standard: "Standard",
  soon: "Needed soon",
  emergency: "Emergency",
};

const initialState: FormState = {
  category: "",
  manufacturer: "",
  model: "",
  serial: "",
  unitSystem: "metric",
  description: "",
  symptoms: "",
  country: "",
  destination: "",
  urgency: "standard",
  contactPreference: "email",
  contactName: "",
  contactEmail: "",
  contactPhone: "",
};

export function RequestWizard() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initialState);
  const [files, setFiles] = useState<LocalFile[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      files.forEach((item) => {
        if (item.preview) URL.revokeObjectURL(item.preview);
      });
    };
  }, [files]);

  const canTextOnly = form.description.trim() || form.symptoms.trim() || files.length > 0;

  const summary = useMemo(() => form, [form]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function addFiles(list: FileList | File[]) {
    const incoming = Array.from(list);
    const combined = [...files.map((item) => item.file), ...incoming];
    const fileError = validateFiles(combined);
    if (fileError) {
      setErrors((current) => ({ ...current, files: fileError }));
      return;
    }

    const next = incoming.map((file) => ({
      id: createId("file"),
      file,
      preview: file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined,
    }));
    setFiles((current) => [...current, ...next]);
    setErrors((current) => {
      const next = { ...current };
      delete next.files;
      return next;
    });
  }

  function removeFile(id: string) {
    setFiles((current) => {
      const target = current.find((item) => item.id === id);
      if (target?.preview) URL.revokeObjectURL(target.preview);
      return current.filter((item) => item.id !== id);
    });
  }

  function validateStep(index: number) {
    const nextErrors: Record<string, string> = {};
    if (index === 0 && !form.category) nextErrors.category = "Choose an equipment category.";
    if (index === 1 && !canTextOnly) {
      nextErrors.description = "Describe the component, the symptoms, or add a file.";
    }
    if (index === 3) {
      if (!form.country) nextErrors.country = "Choose a country.";
      const destinationError = required(form.destination, "Delivery destination");
      if (destinationError) nextErrors.destination = destinationError;
      const nameError = required(form.contactName, "Name");
      if (nameError) nextErrors.contactName = nameError;
      if (!isEmail(form.contactEmail)) nextErrors.contactEmail = "Enter a valid email address.";
      if (form.contactPreference !== "email" && !form.contactPhone.trim()) {
        nextErrors.contactPhone = "Add a phone number for this contact preference.";
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function goNext() {
    if (!validateStep(step)) return;
    setStep((current) => Math.min(current + 1, steps.length - 1));
  }

  function downloadSummary() {
    if (!form.category) return;
    const request: IdentificationRequest = {
      id: createId("req"),
      createdAt: new Date().toISOString(),
      category: form.category,
      manufacturer: form.manufacturer.trim(),
      model: form.model.trim(),
      serial: form.serial.trim(),
      unitSystem: form.unitSystem,
      description: form.description.trim(),
      symptoms: form.symptoms.trim(),
      attachments: files.map((item) => ({
        id: item.id,
        name: item.file.name,
        type: item.file.type,
        size: item.file.size,
        kind: item.file.type === "application/pdf" ? "manual" : "photo",
      })),
      country: form.country,
      destination: form.destination.trim(),
      urgency: form.urgency,
      contactPreference: form.contactPreference,
      contactName: form.contactName.trim(),
      contactEmail: form.contactEmail.trim(),
      contactPhone: form.contactPhone.trim(),
    };

    downloadTextFile(`${request.id}.txt`, formatRequestSummary(request));
    saveRequest(request);
    setDownloadedId(request.id);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
      <ol className="panel h-fit space-y-2 p-4">
        {steps.map((label, index) => (
          <li key={label}>
            <button
              type="button"
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left ${
                index === step ? "bg-ink text-paper" : "text-silver"
              }`}
              onClick={() => {
                if (index < step) setStep(index);
              }}
            >
              <span className="tech-label">0{index + 1}</span>
              {label}
            </button>
          </li>
        ))}
      </ol>

      <div className="panel p-5 md:p-7">
        <AvailabilityNote>
          You can prepare and download this request on your device. Identification,
          supplier quotations and checkout are not available here yet. Files stay in
          this browser.
        </AvailabilityNote>

        {step === 0 ? (
          <div className="mt-6 space-y-5">
            <fieldset className="field">
              <legend>Equipment category</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {equipmentCategories.map((category) => (
                  <label
                    key={category.id}
                    className={`rounded-xl border px-4 py-3 ${
                      form.category === category.id ? "border-acid" : "border-line"
                    }`}
                  >
                    <input
                      type="radio"
                      name="category"
                      className="mr-2"
                      checked={form.category === category.id}
                      onChange={() => update("category", category.id)}
                    />
                    <span className="font-semibold">{category.label}</span>
                    <span className="mt-1 block text-sm text-silver">{category.description}</span>
                  </label>
                ))}
              </div>
              {errors.category ? <p className="error-text">{errors.category}</p> : null}
            </fieldset>
            <div className="grid gap-4 md:grid-cols-3">
              <Field label="Manufacturer" value={form.manufacturer} onChange={(value) => update("manufacturer", value)} hint="Optional if unknown" />
              <Field label="Model" value={form.model} onChange={(value) => update("model", value)} hint="Optional if unknown" mono />
              <Field label="Serial number" value={form.serial} onChange={(value) => update("serial", value)} hint="Optional if unknown" mono />
            </div>
            <fieldset className="field">
              <legend>Units</legend>
              <div className="flex gap-4">
                {(["metric", "imperial"] as const).map((unit) => (
                  <label key={unit} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="units"
                      checked={form.unitSystem === unit}
                      onChange={() => update("unitSystem", unit)}
                    />
                    {unit === "metric" ? "Metric" : "Imperial"}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="mt-6 space-y-5">
            <div className="field">
              <label htmlFor="description">Component description</label>
              <textarea
                id="description"
                className="textarea"
                value={form.description}
                onChange={(event) => update("description", event.target.value)}
                aria-invalid={Boolean(errors.description)}
              />
              <p className="hint">Describe what failed, where it sits, or any visible markings.</p>
            </div>
            <div className="field">
              <label htmlFor="symptoms">Symptoms</label>
              <textarea
                id="symptoms"
                className="textarea"
                value={form.symptoms}
                onChange={(event) => update("symptoms", event.target.value)}
              />
            </div>
            {errors.description ? <p className="error-text">{errors.description}</p> : null}
          </div>
        ) : null}

        {step === 2 ? (
          <div className="mt-6 space-y-5">
            <div
              className="rounded-xl border border-dashed border-line bg-ink px-4 py-10 text-center"
              onDragOver={(event: DragEvent<HTMLDivElement>) => event.preventDefault()}
              onDrop={(event: DragEvent<HTMLDivElement>) => {
                event.preventDefault();
                addFiles(event.dataTransfer.files);
              }}
            >
              <Upload className="mx-auto text-acid" />
              <p className="mt-3">Drop photographs or a manual here</p>
              <p className="hint mt-1">JPEG, PNG, WebP or PDF. Up to {maxFiles} files, 10 MB each.</p>
              <button
                type="button"
                className="btn btn-secondary mt-4"
                onClick={() => inputRef.current?.click()}
              >
                Choose files
              </button>
              <input
                ref={inputRef}
                id="request-files"
                type="file"
                className="sr-only"
                accept={acceptedFileTypes.join(",")}
                multiple
                aria-label="Choose photographs or a manual"
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  if (event.target.files) addFiles(event.target.files);
                  event.target.value = "";
                }}
              />
            </div>
            {errors.files ? <p className="error-text">{errors.files}</p> : null}
            <ul className="grid gap-3 sm:grid-cols-2">
              {files.map((item) => (
                <li key={item.id} className="flex items-center gap-3 rounded-xl border border-line p-3">
                  {item.preview ? (
                    // Local object URLs are not compatible with next/image.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.preview} alt="" className="h-14 w-14 rounded-md object-cover" />
                  ) : (
                    <FileText className="text-cobalt" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm">{item.file.name}</p>
                    <p className="hint">{Math.ceil(item.file.size / 1024)} KB</p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => removeFile(item.id)}
                    aria-label={`Remove ${item.file.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul>
            <p className="hint">Text-only requests are allowed. Files are not read or uploaded.</p>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="field">
              <label htmlFor="country">Country</label>
              <select
                id="country"
                className="select"
                value={form.country}
                onChange={(event) => update("country", event.target.value)}
                aria-invalid={Boolean(errors.country)}
              >
                <option value="">Select a country</option>
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
              {errors.country ? <p className="error-text">{errors.country}</p> : null}
            </div>
            <Field
              label="Delivery destination"
              value={form.destination}
              onChange={(value) => update("destination", value)}
              error={errors.destination}
              hint="City, region or site"
            />
            <div className="field">
              <label htmlFor="urgency">Urgency</label>
              <select
                id="urgency"
                className="select"
                value={form.urgency}
                onChange={(event) => update("urgency", event.target.value as Urgency)}
              >
                <option value="standard">Standard</option>
                <option value="soon">Needed soon</option>
                <option value="emergency">Emergency</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="preference">Contact preference</label>
              <select
                id="preference"
                className="select"
                value={form.contactPreference}
                onChange={(event) =>
                  update("contactPreference", event.target.value as ContactPreference)
                }
              >
                <option value="email">Email</option>
                <option value="phone">Phone</option>
                <option value="either">Either</option>
              </select>
            </div>
            <Field label="Name" value={form.contactName} onChange={(value) => update("contactName", value)} error={errors.contactName} />
            <Field label="Email" value={form.contactEmail} onChange={(value) => update("contactEmail", value)} error={errors.contactEmail} />
            <Field
              label="Phone"
              value={form.contactPhone}
              onChange={(value) => update("contactPhone", value)}
              error={errors.contactPhone}
              hint={form.contactPreference === "email" ? "Optional" : "Required for this preference"}
            />
          </div>
        ) : null}

        {step === 4 ? (
          <div className="mt-6 space-y-5">
            <h2 className="display text-3xl">Review your request</h2>
            <dl className="grid gap-3 md:grid-cols-2">
              <SummaryItem
                label="Category"
                value={
                  summary.category ? categoryLabel(summary.category) : "Not provided"
                }
              />
              <SummaryItem label="Manufacturer" value={summary.manufacturer || "Not provided"} />
              <SummaryItem label="Model" value={summary.model || "Not provided"} />
              <SummaryItem label="Serial" value={summary.serial || "Not provided"} />
              <SummaryItem label="Description" value={summary.description || "Not provided"} />
              <SummaryItem label="Symptoms" value={summary.symptoms || "Not provided"} />
              <SummaryItem label="Country" value={summary.country} />
              <SummaryItem label="Destination" value={summary.destination} />
              <SummaryItem label="Urgency" value={urgencyLabels[summary.urgency]} />
              <SummaryItem
                label="Files"
                value={files.length ? files.map((item) => item.file.name).join(", ") : "None"}
              />
            </dl>
            <div className="flex flex-wrap gap-3">
              <button type="button" className="btn btn-secondary" onClick={() => setStep(0)}>
                Edit equipment
              </button>
              <button type="button" className="btn btn-primary" onClick={downloadSummary}>
                Download request
              </button>
            </div>
            {downloadedId ? (
              <p role="status" className="text-silver">
                Request {downloadedId} was downloaded and saved on this device.{" "}
                <Link href="/requests" className="text-acid">
                  View your requests
                </Link>
              </p>
            ) : null}
          </div>
        ) : null}

        {step < 4 ? (
          <div className="mt-8 flex justify-between gap-3">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setStep((current) => Math.max(current - 1, 0))}
              disabled={step === 0}
            >
              Back
            </button>
            <button type="button" className="btn btn-primary" onClick={goNext}>
              Continue
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  hint,
  error,
  mono = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  error?: string;
  mono?: boolean;
}) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        className={`input ${mono ? "font-mono" : ""}`}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
      />
      {hint ? <p className="hint">{hint}</p> : null}
      {error ? <p className="error-text">{error}</p> : null}
    </div>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line p-3">
      <dt className="tech-label">{label}</dt>
      <dd className="mt-1">{value}</dd>
    </div>
  );
}
