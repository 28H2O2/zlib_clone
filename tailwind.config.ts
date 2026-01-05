import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Z-Library 品牌色
        zlib: {
          primary: "#49AFCD",      // 主色调 - 青蓝色
          secondary: "#3A9BB9",    // 次要色
          light: "#E8F7FA",        // 浅背景色
          dark: "#2D8AA8",         // 深色
          accent: "#FF9500",       // 强调色 - 橙色
          bg: "#F5FAFB",           // 页面背景
          text: "#333333",         // 主文本
          muted: "#888888",        // 次要文本
        },
      },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

