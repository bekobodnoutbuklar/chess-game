import { USERNAME_KEY } from "@/lib/storage/statistics";
import { readStorage, writeStorage } from "@/lib/storage/local-storage";

export interface UsernameValidation {
  ok: boolean;
  value: string;
  error?: string;
}

export function validateUsername(raw: string): UsernameValidation {
  const value = raw.trim();

  if (value.length < 3) {
    return { ok: false, value, error: "Username kamida 3 belgidan iborat bo‘lishi kerak." };
  }
  if (value.length > 20) {
    return { ok: false, value, error: "Username 20 belgidan oshmasligi kerak." };
  }
  if (!/^[\p{L}\p{N} _.-]+$/u.test(value)) {
    return {
      ok: false,
      value,
      error: "Username faqat harf, raqam, bo‘sh joy, nuqta, tire yoki pastki chiziqdan iborat bo‘lsin.",
    };
  }

  return { ok: true, value };
}

export function loadUsername(): string {
  return readStorage(USERNAME_KEY)?.trim() ?? "";
}

export function saveUsername(value: string): boolean {
  return writeStorage(USERNAME_KEY, value.trim());
}