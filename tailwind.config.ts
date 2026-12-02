import type { Config } from "tailwindcss";

/**
 * CAREWELL DESIGN TOKENS
 * ----------------------
 * Palette matches the companion Carewell patient app (dental-clinic-pwa) —
 * same manifest.webmanifest theme_color/background_color, same `brand`
 * scale, same `ink`/`accent` values — so the marketing site and the app read
 * as one product. (The live carewelldentalclinicvengara.dialndial.com site's
 * red/navy is unrelated: that's dialndial.com's generic shared "mini"
 * directory-builder theme, not Carewell's own branding.)
 *
 * `pink` is the one accent used for CTAs, links and interactive text.
 * `accent` is reserved for the brand's signature `from-pink to-accent`
 * gradient fills (buttons, badges, icon tiles) with white text on top —
 * never used as bare small text, matching how the app itself uses it.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0A",         // near-black, as the reference's #000
        "ink-soft": "#1A1A1A",
        paper: "#FAF8F5",         // warm off-white
        white: "#FFFFFF",
        pink: {
          50: "#FFF1EE",
          100: "#FFDDD6",
          200: "#FFB9AB",
          400: "#FF6A4F",       // accent on dark surfaces
          DEFAULT: "#EF3E23",   // reference brand orange-red
          bright: "#FF3600",
          deep: "#C42D14",      // AA-contrast for small text on light
          900: "#480B01",       // reference's dark maroon
        },
        accent: "#C42D14",
        ash: "#666666",         // reference grey
        "ash-light": "#CCCCCC",
      },
      fontFamily: {
        // wired via next/font in app/layout.tsx → CSS variables
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        // fluid display scale — clamps prevent mobile horizontal overflow
        "display-xl": ["clamp(2.75rem, 10vw, 9rem)", { lineHeight: "0.92", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.25rem, 7vw, 6rem)", { lineHeight: "0.95", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(1.75rem, 4.5vw, 3.5rem)", { lineHeight: "1.0", letterSpacing: "-0.02em" }],
        eyebrow: ["0.75rem", { lineHeight: "1", letterSpacing: "0.22em" }],
      },
      maxWidth: {
        edge: "1600px",
      },
      transitionTimingFunction: {
        // shared premium easing (matches GSAP power curves below)
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
