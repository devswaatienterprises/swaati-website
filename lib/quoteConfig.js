// Centralized configuration for the Get Quote / Enquiry Google Apps Script endpoint.
// Uses NEXT_PUBLIC_GOOGLE_APPS_SCRIPT_URL when set, with the deployed Web App URL as default for static exports.
const DEFAULT_QUOTE_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwN2H-dsfEb6UaFfBUx6VQ4aj0Nx5jxjYEjU8JbD5dflSewN6-ec6O2Z1LSFRQgv_L6/exec';

export const QUOTE_APPS_SCRIPT_URL = (
  process.env.NEXT_PUBLIC_GOOGLE_APPS_SCRIPT_URL || DEFAULT_QUOTE_APPS_SCRIPT_URL
).trim();
