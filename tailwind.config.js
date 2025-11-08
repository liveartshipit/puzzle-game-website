module.exports = {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(220, 8%, 28%)",
        input: "hsl(220, 8%, 28%)",
        ring: "hsl(308, 85%, 60%)",
        background: "hsl(220, 50%, 8%)",
        foreground: "hsl(0, 0%, 98%)",
        primary: {
          DEFAULT: "hsl(184, 80%, 52%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        secondary: {
          DEFAULT: "hsl(184, 45%, 40%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        tertiary: {
          DEFAULT: "hsl(308, 85%, 60%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        neutral: {
          DEFAULT: "hsl(220, 50%, 8%)",
          foreground: "hsl(0, 0%, 98%)",
        },
        success: {
          DEFAULT: "hsl(145, 60%, 45%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        warning: {
          DEFAULT: "hsl(35, 90%, 55%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        destructive: {
          DEFAULT: "hsl(0, 84%, 60%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        muted: {
          DEFAULT: "hsl(220, 8%, 18%)",
          foreground: "hsl(220, 8%, 68%)",
        },
        accent: {
          DEFAULT: "hsl(308, 85%, 60%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        popover: {
          DEFAULT: "hsl(220, 50%, 8%)",
          foreground: "hsl(0, 0%, 98%)",
        },
        card: {
          DEFAULT: "hsl(220, 8%, 10%)",
          foreground: "hsl(0, 0%, 98%)",
        },
        gray: {
          50: "hsl(220, 10%, 96%)",
          100: "hsl(220, 8%, 90%)",
          200: "hsl(220, 8%, 80%)",
          300: "hsl(220, 8%, 68%)",
          400: "hsl(220, 8%, 55%)",
          500: "hsl(220, 8%, 45%)",
          600: "hsl(220, 8%, 38%)",
          700: "hsl(220, 8%, 28%)",
          800: "hsl(220, 8%, 18%)",
          900: "hsl(220, 8%, 10%)",
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        heading: ['"Poppins"', 'sans-serif'],
      },
      borderRadius: {
        lg: "8px",
        md: "6px",
        sm: "4px",
      },
      spacing: {
        '4': '1rem',
        '8': '2rem',
        '12': '3rem',
        '16': '4rem',
        '24': '6rem',
        '32': '8rem',
      },
      backgroundImage: {
        'gradient-1': 'linear-gradient(135deg, hsl(184, 80%, 52%) 0%, hsl(308, 85%, 60%) 100%)',
        'gradient-2': 'linear-gradient(145deg, hsl(184, 45%, 40%) 0%, hsl(220, 50%, 8%) 100%)',
        'button-border-gradient': 'linear-gradient(90deg, hsl(184, 80%, 52%) 0%, hsl(308, 85%, 60%) 100%)',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
