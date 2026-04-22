import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { 
    extend: {
      colors: { 
        primary: "#FFFFFF", 
        secondary: "#4B0082", 
        accent: "#FFD700",
        lagoon: "#00CED1"
      },
      fontFamily: { 
        heading: ["var(--font-heading)"], 
        sans: ["var(--font-body)"] 
      }
    }
  },
  plugins: []
};
export default config;