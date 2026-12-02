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
        ink: "#212529",         // live site text colour
        "ink-soft": "#1E1E1E",    // live site footer
        band: "#F4F6F8",        // live site grey section band
        logo: "#D8127E",        // Carewell logo magenta
        paper: "#FFFFFF",         // live site page background
        white: "#FFFFFF",
        pink: {
          50: "#FFF3ED",
          100: "#FFE0D1",
          200: "#FFC2A3",
          400: "#FF7A45",       // accent on dark surfaces
          DEFAULT: "#F14F0F",   // live site buttons & dividers
          bright: "#FF6A2B",
          deep: "#C43B05",      // AA-contrast for small text on light
          900: "#4A1A05",
        },
        accent: "#C43B05",
        ash: "#6C757D",         // live site grey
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
