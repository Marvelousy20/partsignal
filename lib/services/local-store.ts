import type { IdentificationRequest } from "@/lib/domain/types";

const REQUESTS_KEY = "partsignal.requests";
const listeners = new Set<() => void>();
const emptyRequests: IdentificationRequest[] = [];

let cachedRaw = "";
let cachedRequests: IdentificationRequest[] = emptyRequests;

function canUseStorage() {
  return typeof window !== "undefined";
}

function emit() {
  listeners.forEach((listener) => listener());
}

export function subscribeRequests(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function readRequests(): IdentificationRequest[] {
  if (!canUseStorage()) return emptyRequests;
  try {
    const raw = window.localStorage.getItem(REQUESTS_KEY) ?? "[]";
    if (raw === cachedRaw) return cachedRequests;
    const parsed = JSON.parse(raw) as IdentificationRequest[];
    cachedRaw = raw;
    cachedRequests = Array.isArray(parsed) ? parsed : emptyRequests;
    return cachedRequests;
  } catch {
    cachedRaw = "";
    cachedRequests = emptyRequests;
    return emptyRequests;
  }
}

export function getServerRequests() {
  return emptyRequests;
}

export function saveRequest(request: IdentificationRequest) {
  const next = [request, ...readRequests().filter((item) => item.id !== request.id)];
  window.localStorage.setItem(REQUESTS_KEY, JSON.stringify(next));
  cachedRaw = "";
  emit();
  return next;
}

export function deleteRequest(id: string) {
  const next = readRequests().filter((item) => item.id !== id);
  window.localStorage.setItem(REQUESTS_KEY, JSON.stringify(next));
  cachedRaw = "";
  emit();
  return next;
}

export function clearRequests() {
  window.localStorage.removeItem(REQUESTS_KEY);
  cachedRaw = "";
  emit();
}
