import typography from "@tailwindcss/typography"
import lineClamp from "@tailwindcss/line-clamp"

import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/modules/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#d9407d",
        secondary: "rgb(246, 246, 248)",
      },
      boxShadow: {
        card: "rgba(0, 0, 0, 0.2) 0px 0px 6px",
      },
    },
  },
  plugins: [typography, lineClamp],
}
export default config
