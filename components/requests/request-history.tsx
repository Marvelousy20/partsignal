"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { categoryLabel } from "@/lib/data/content";
import type { IdentificationRequest } from "@/lib/domain/types";
import { downloadTextFile } from "@/lib/services/download";
import { formatRequestSummary } from "@/lib/services/export-request";
import {
  clearRequests,
  deleteRequest,
  getServerRequests,
  readRequests,
  subscribeRequests,
} from "@/lib/services/local-store";

export function RequestHistory() {
  const requests = useSyncExternalStore(
    subscribeRequests,
    readRequests,
    getServerRequests,
  );

  if (requests.length === 0) {
    return (
      <div className="panel p-8">
        <h2 className="display text-3xl">No requests on this device</h2>
        <p className="mt-3 max-w-2xl text-silver">
          When you download a request summary, the typed details are stored here. Candidate
          parts and supplier quotations will appear only when they exist.
        </p>
        <Link href="/identify" className="btn btn-primary mt-6">
          Identify a part
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            clearRequests();
          }}
        >
          Clear saved requests
        </button>
      </div>
      {requests.map((request) => (
        <RequestCard
          key={request.id}
          request={request}
          onDelete={() => {
            deleteRequest(request.id);
          }}
        />
      ))}
    </div>
  );
}

function RequestCard({
  request,
  onDelete,
}: {
  request: IdentificationRequest;
  onDelete: () => void;
}) {
  return (
    <article className="panel p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="tech-label">{request.id}</p>
          <h2 className="display mt-2 text-2xl">{categoryLabel(request.category)} request</h2>
          <p className="mt-2 text-silver">
            {request.model || "Model not provided"} · {request.country}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() =>
              downloadTextFile(`${request.id}.txt`, formatRequestSummary(request))
            }
          >
            Download request
          </button>
          <button type="button" className="btn btn-secondary" onClick={onDelete}>
            Delete
          </button>
        </div>
      </div>
      <p className="mt-4 text-silver">{request.description || request.symptoms}</p>
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        <EmptySurface title="Candidate parts" body="No identification results are available for this request." />
        <EmptySurface title="Compatible alternatives" body="No alternative parts have been recorded." />
        <EmptySurface title="Supplier quotations" body="No quotations have been received." />
      </div>
    </article>
  );
}

function EmptySurface({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl border border-line p-4">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-silver">{body}</p>
    </div>
  );
}
