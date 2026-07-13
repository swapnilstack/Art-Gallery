import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// ✅ No Tailwind import needed
export default defineConfig({
  plugins: [react()],
});
