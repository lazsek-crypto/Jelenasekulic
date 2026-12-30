import type { ReactNode } from "react";
import { V2Document, v2Metadata } from "@/components/version2/document";

export const metadata = v2Metadata("en");

export default function Layout({ children }: { children: ReactNode }) {
  return <V2Document locale="en">{children}</V2Document>;
}
