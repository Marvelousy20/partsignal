const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const acceptedFileTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
] as const;

export const maxFileSizeBytes = 10 * 1024 * 1024;
export const maxFiles = 8;

export function isEmail(value: string) {
  return emailPattern.test(value.trim());
}

export function required(value: string, label: string) {
  return value.trim() ? null : `${label} is required.`;
}

export function validateFiles(files: File[]) {
  if (files.length > maxFiles) {
    return `You can attach up to ${maxFiles} files.`;
  }

  for (const file of files) {
    if (!acceptedFileTypes.includes(file.type as (typeof acceptedFileTypes)[number])) {
      return `${file.name} is not a supported file type. Use JPEG, PNG, WebP or PDF.`;
    }
    if (file.size > maxFileSizeBytes) {
      return `${file.name} is larger than 10 MB.`;
    }
  }

  return null;
}
