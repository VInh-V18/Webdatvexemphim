import { isAxiosError } from 'axios';

// Extracts the backend's { message } from a failed axios request, falling
// back to a default message for anything else (network errors, etc.).
// Centralized because `catch (err)` types `err` as `unknown` under strict
// TypeScript, and this exact fallback pattern is used across nearly every
// page's form-submit handlers.
export const getErrorMessage = (err: unknown, fallback: string): string => {
  if (isAxiosError(err)) {
    const message = (err.response?.data as { message?: string } | undefined)?.message;
    if (message) return message;
  }
  return fallback;
};
