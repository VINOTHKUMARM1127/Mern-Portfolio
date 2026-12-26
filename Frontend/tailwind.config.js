const themeColor = (name) => `rgb(var(--theme-${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: themeColor("ink"),
        "on-bright": "var(--color-on-bright)",
        surface: themeColor("surface"),
        panel: themeColor("panel"),
        secondary: themeColor("secondary"),
        muted: themeColor("muted"),
        subtle: themeColor("subtle"),
        brand: themeColor("brand"),
        accent: themeColor("accent"),
        positive: themeColor("positive"),
        caution: themeColor("caution"),
        danger: themeColor("danger"),
      },
    },
  },
  plugins: [],
}
