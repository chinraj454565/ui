import typography from "@tailwindcss/typography"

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
        primary: "#962E3C",
        primaryLight: "#F6E4E8",
        secondary: "rgb(246, 246, 248)",
        primaryGrey: "#212B35",
        primaryGreen: "#31D490",
        primaryBlue: "#1070CA",
        primaryYellow: "#FFBE45",
        primaryOrange: "#FFF8EC",
        primaryRed: "#FF4F61",
        primaryRedLight: "#FEF6F6",
        primaryBlueLight: "#F1FBFC",
        primaryGreenLight: "#F1FAF5",
        borderPrimary: "#AEAEAE",
      },
      boxShadow: {
        card: "rgba(0, 0, 0, 0.2) 0px 0px 6px",
        "custom-faint":
          "0px 1px 3px 3px rgba(139, 139, 139, 0.25), 0px 1px 17px rgba(139, 139, 139, 0.25)",
        faint: "0px 1px 17px 3px rgba(139, 139, 139, 0.25)",
      },
      screens: {
        xs: "380px",
        "custom-md": "900px",
      },
      borderRadius: {
        primary: "10px",
      },
    },
  },
  plugins: [typography],
}
export default config
