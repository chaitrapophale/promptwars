/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "inverse-on-surface": "#f0f0f2",
        "outline-variant": "#c6c5d4",
        "surface-container": "#eeeef0",
        "tertiary": "#7b0035",
        "on-secondary-fixed-variant": "#2f3f92",
        "on-primary-fixed": "#000e5e",
        "primary-fixed": "#dee0ff",
        "surface-container-high": "#e8e8ea",
        "surface": "#f9f9fb",
        "inverse-primary": "#bbc3ff",
        "on-secondary-fixed": "#00105b",
        "on-background": "#1a1c1d",
        "on-tertiary-fixed-variant": "#8f003f",
        "tertiary-fixed": "#ffd9df",
        "primary-container": "#3949ab",
        "on-primary": "#ffffff",
        "on-primary-container": "#bbc3ff",
        "surface-bright": "#f9f9fb",
        "surface-container-highest": "#e2e2e4",
        "surface-container-low": "#f3f3f5",
        "background": "#f9f9fb",
        "secondary-fixed": "#dee0ff",
        "primary-fixed-dim": "#bbc3ff",
        "tertiary-container": "#a6004a",
        "on-tertiary-container": "#ffb2c2",
        "on-tertiary": "#ffffff",
        "secondary": "#4858ab",
        "surface-dim": "#d9dadc",
        "error-container": "#ffdad6",
        "inverse-surface": "#2f3132",
        "on-surface": "#1a1c1d",
        "on-primary-fixed-variant": "#2c3c9e",
        "secondary-container": "#96a5ff",
        "primary": "#1e3093",
        "outline": "#767684",
        "error": "#ba1a1a",
        "surface-variant": "#e2e2e4",
        "on-error": "#ffffff",
        "on-secondary": "#ffffff",
        "surface-tint": "#4555b7",
        "secondary-fixed-dim": "#bac3ff",
        "on-surface-variant": "#454652",
        "surface-container-lowest": "#ffffff",
        "tertiary-fixed-dim": "#ffb1c1",
        "on-error-container": "#93000a",
        "on-secondary-container": "#27378a",
        "on-tertiary-fixed": "#3f0018"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      fontFamily: {
        "headline": ["Manrope", "sans-serif"],
        "body": ["Public Sans", "sans-serif"],
        "label": ["Public Sans", "sans-serif"]
      }
    },
  },
  plugins: [],
};


