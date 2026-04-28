import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["nextjs", "react", "typescript", "vitest"],
  options: {
    typeAware: true,
    typeCheck: true,
    maxWarnings: 1,
  },
});
