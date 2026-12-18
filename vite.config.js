// TÁC GIẢ: THÀNH VIÊN 1 — cấu hình Vite với plugin React
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "./",
  plugins: [react()],
});
