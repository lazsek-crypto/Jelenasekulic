import type { ReactNode } from "react";
import { V3Document, v3Metadata, v3Viewport } from "@/components/version3/document";

export const metadata = v3Metadata("en");
export const viewport = v3Viewport;

export default function Layout({ children }: { children: ReactNode }) {
  return <V3Document locale="en">{children}</V3Document>;
}
