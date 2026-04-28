import "@testing-library/jest-dom/vitest";
import { beforeAll, afterAll } from "vitest";

// Suppress all console output during tests to avoid React error boundary noise
const originalError = console.error;
const originalWarn = console.warn;
const originalLog = console.log;

beforeAll(() => {
  // Suppress all console.error calls (React error boundaries, jsdom errors, etc.)
  console.error = () => {};

  // Suppress all console.warn calls
  console.warn = () => {};

  // Keep console.log for debugging if needed
  // console.log = () => {};
});

afterAll(() => {
  console.error = originalError;
  console.warn = originalWarn;
  console.log = originalLog;
});
