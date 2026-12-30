import { Special_Gothic } from "next/font/google";

// One typeface in one weight for the whole version. latin-ext carries č, ć, š, ž and đ.
const gothic = Special_Gothic({ weight: "600", subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-gothic" });

export const v3Fonts = gothic.variable;
