import { Instrument_Serif, Inter, JetBrains_Mono, Outfit } from "next/font/google";

// Only "latin" is preloaded. Glyphs such as ć, š and ž come from the latin-ext
// files, which the browser fetches when the text needs them.
const outfit = Outfit({ subsets: ["latin"], display: "swap", variable: "--font-outfit" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", display: "swap", variable: "--font-instrument" });
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-jetbrains", preload: false });

export const fontVariables = `${outfit.variable} ${serif.variable} ${inter.variable} ${mono.variable}`;
