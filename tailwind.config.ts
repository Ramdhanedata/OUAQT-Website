import type { Config } from "tailwindcss";

// TODO(customize): Swap the accent color here to rebrand OUAQT's whole palette
// in one place. A couple of alternatives that keep the "quiet luxury" feel:
//   - Deep emerald:  { DEFAULT: "#10B981", foreground: "#04140F" }
//   - Electric lime: { DEFAULT: "#C4F042", foreground: "#101400" }
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    // The builder and the screens shared with the desktop app.
    "./builder/**/*.{ts,tsx}",
    "./app-ui/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        // The builder switches from one-question-per-screen to questions
        // beside a live preview here, as the brief asks.
        wizard: "900px",
      },
      colors: {
        /*
         * The same values as the CSS variables at the top of globals.css,
         * written out here so Tailwind's /NN opacity modifier works on them.
         * Pointed at var(--background) and friends, Tailwind had no way to
         * apply an opacity, so bg-background/95, bg-surface/80 and the rest
         * generated no CSS at all and the products menu under the top bar
         * was see-through. Change a colour in both places.
         */
        background: "#f0eee6",
        foreground: "#0a0a0a",
        muted: "#f4f3ee",
        "muted-foreground": "#6b6b68",
        border: "#e0ddd3",
        surface: "#faf9f5",
        accent: {
          DEFAULT: "#C9A961",
          foreground: "#0A0A0A",
        },
        /*
         * What went wrong: a refused payment, a field to correct. Used by the
         * builder and the admin area from the start and never defined, so
         * every error read in plain black. A red that still reads on ivory.
         */
        destructive: "#B42318",
        /*
         * The desktop app's own tokens (src/tokens.css there), for the
         * builder's preview of it. The preview has to look like the app,
         * not like the website around it.
         */
        app: {
          background: "#f0eee6",
          surface: "#faf9f5",
          raised: "#fdfcf9",
          hover: "#e6e3d9",
          selected: "#dcd8cc",
          line: "#e0ddd3",
          strong: "#cfcbc0",
          ink: "#0a0a0a",
          ink2: "#3d3c38",
          ink3: "#5f5d57",
          gold: "#c9a961",
          "gold-ink": "#735c24",
          warning: "#8a5300",
          "warning-soft": "#f5e4c3",
          danger: "#b42318",
          "danger-soft": "#f6dad5",
          success: "#2e6b34",
          "success-soft": "#d9ead5",
        },
      },
      fontFamily: {
        // The site's face for French and English (Geist, see the layout).
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        // The app's own serif, kept for the receipt the builder draws.
        serif: ["var(--font-serif)", "Georgia", "Times New Roman", "serif"],
        // Applied on <body> when the locale is Arabic. Geist has no Arabic
        // glyphs, so Cairo carries the Arabic and Geist any Latin inside it.
        arabic: ["var(--font-arabic)", "var(--font-sans)", "sans-serif"],
      },
      letterSpacing: {
        // A modern sans tightens a little at heading sizes. Every heading
        // already uses tracking-tight, so tuning it here sets them all.
        // Arabic is never tracked: see globals.css.
        tight: "-0.02em",
        display: "-0.035em",
      },
      boxShadow: {
        // Soft, layered depth for the device frames and raised cards.
        device: "0 1px 1px rgba(10,10,10,0.04), 0 12px 24px -8px rgba(10,10,10,0.12), 0 50px 100px -40px rgba(10,10,10,0.35)",
        card: "0 1px 2px rgba(10,10,10,0.04), 0 8px 24px -12px rgba(10,10,10,0.12)",
      },
      maxWidth: {
        container: "1200px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-16px) translateX(8px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        float: "float 12s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
