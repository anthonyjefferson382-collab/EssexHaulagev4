import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: 'class',
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { essex: { blue: "#1f4acc", red: "#e5383b", white: "#ffffff" } }
    }
  },
  plugins: [],
};
export default config;
