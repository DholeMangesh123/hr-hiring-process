import type { Config } from 'tailwindcss'

export default {
  content: ["./app/**/*.{ts,tsx,mdx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { 50:"#f6f7f8",100:"#eceef1",200:"#d6dbe0",300:"#b2bcc6",400:"#8b9aaa",500:"#667789",600:"#4d5c6f",700:"#3e4a59",800:"#323c47",900:"#2b333c" },
        accent: { 500:"#3b82f6" }
      },
      boxShadow: { soft: "0 6px 24px rgba(0,0,0,0.08)" },
      borderRadius: { xl2: "1.25rem" }
    }
  },
  plugins: []
} satisfies Config
