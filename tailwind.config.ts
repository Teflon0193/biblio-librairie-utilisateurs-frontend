import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"], theme: { extend: { fontFamily: { display: ["Poppins", "Arial", "sans-serif"], sans: ["Circular Std", "Circular", "Inter", "Arial", "sans-serif"] }, colors: { forest: "#50301D", cream: "#faf7f0", gold: "#CD935B" } } }, plugins: [] } satisfies Config;
