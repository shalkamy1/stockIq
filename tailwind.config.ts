import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/shared/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#000000",
        signal: "#0428cb",
        arc: "#34fcff",
        halo: "#afb4db",
        carbon: "#222222",
        fog: "#6b6b83",
        mist: "#8185a0",
        silver: "#dbdcdf",
        paper: "#ffffff"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "SFMono-Regular", "Consolas", "monospace"]
      },
      boxShadow: {
        glow: "0 0 56px rgba(52, 252, 255, 0.12)"
      },
      borderRadius: {
        card: "8px",
        tag: "4px"
      }
    }
  },
  plugins: []
};

export default config;
