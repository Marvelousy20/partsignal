"use client";

import { FormEvent, useState } from "react";
import type { EnquiryKind } from "@/lib/domain/types";
import { createId, downloadTextFile } from "@/lib/services/download";
import { formatEnquiry } from "@/lib/services/export-request";
import { isEmail, required } from "@/lib/validation";

type FieldErrors = Record<string, string>;

export function EnquiryForm({
  kind,
  submitLabel,
  extraFields = [],
  defaultMessage = "",
}: {
  kind: EnquiryKind;
  submitLabel: string;
  extraFields?: {
    name: string;
    label: string;
    required?: boolean;
    options?: string[];
  }[];
  defaultMessage?: string;
}) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [downloaded, setDownloaded] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const company = String(form.get("company") ?? "");
    const message = String(form.get("message") ?? "");
    const nextErrors: FieldErrors = {};

    const nameError = required(name, "Name");
    if (nameError) nextErrors.name = nameError;
    if (!isEmail(email)) nextErrors.email = "Enter a valid email address.";
    const messageError = required(message, "Message");
    if (messageError) nextErrors.message = messageError;

    const extra: Record<string, string> = {};
    for (const field of extraFields) {
      const value = String(form.get(field.name) ?? "");
      extra[field.label] = value;
      if (field.required) {
        const error = required(value, field.label);
        if (error) nextErrors[field.name] = error;
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const enquiry = {
      id: createId("enq"),
      createdAt: new Date().toISOString(),
      kind,
      name: name.trim(),
      email: email.trim(),
      company: company.trim(),
      message: message.trim(),
      extra,
    };

    downloadTextFile(`${enquiry.id}.txt`, formatEnquiry(enquiry));
    setDownloaded(true);
  }

  return (
    <form className="panel space-y-5 p-6" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor={`${kind}-name`}>Name</label>
        <input
          id={`${kind}-name`}
          name="name"
          className="input"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${kind}-name-error` : undefined}
        />
        {errors.name ? (
          <p id={`${kind}-name-error`} className="error-text">
            {errors.name}
          </p>
        ) : null}
      </div>
      <div className="field">
        <label htmlFor={`${kind}-email`}>Email</label>
        <input
          id={`${kind}-email`}
          name="email"
          type="email"
          className="input"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? `${kind}-email-error` : undefined}
        />
        {errors.email ? (
          <p id={`${kind}-email-error`} className="error-text">
            {errors.email}
          </p>
        ) : null}
      </div>
      <div className="field">
        <label htmlFor={`${kind}-company`}>Company (optional)</label>
        <input
          id={`${kind}-company`}
          name="company"
          className="input"
          autoComplete="organization"
        />
      </div>
      {extraFields.map((field) => (
        <div className="field" key={field.name}>
          <label htmlFor={`${kind}-${field.name}`}>
            {field.label}
            {field.required ? "" : " (optional)"}
          </label>
          {field.options ? (
            <select
              id={`${kind}-${field.name}`}
              name={field.name}
              className="select"
              defaultValue=""
              aria-invalid={Boolean(errors[field.name])}
            >
              <option value="">Select an option</option>
              {field.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : (
            <input
              id={`${kind}-${field.name}`}
              name={field.name}
              className="input"
              aria-invalid={Boolean(errors[field.name])}
            />
          )}
          {errors[field.name] ? (
            <p className="error-text">{errors[field.name]}</p>
          ) : null}
        </div>
      ))}
      <div className="field">
        <label htmlFor={`${kind}-message`}>Message</label>
        <textarea
          id={`${kind}-message`}
          name="message"
          className="textarea"
          defaultValue={defaultMessage}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? `${kind}-message-error` : undefined
          }
        />
        {errors.message ? (
          <p id={`${kind}-message-error`} className="error-text">
            {errors.message}
          </p>
        ) : null}
      </div>
      <button type="submit" className="btn btn-primary">
        {submitLabel}
      </button>
      {/* {downloaded ? (
        <p className="text-sm text-silver" role="status">
          Your enquiry file has been downloaded to this device.
        </p>
      ) : (
        <p className="hint">
          This form prepares a file on your device. It does not send the enquiry to a
          server.
        </p>
      )} */}
    </form>
  );
}
