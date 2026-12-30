import { Anybody, Hanken_Grotesk } from "next/font/google";

// One display family from extra-condensed to extra-wide. The h1 needs ć, so latin-ext is preloaded too.
const anybody = Anybody({ subsets: ["latin", "latin-ext"], axes: ["wdth"], display: "swap", variable: "--font-anybody" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], display: "swap", variable: "--font-hanken" });

export const v2Fonts = `${anybody.variable} ${hanken.variable}`;
