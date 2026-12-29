import type { ReactNode } from "react";
import { Document } from "@/components/document";
import { buildMetadata } from "@/lib/metadata";
import "../globals.css";

export const metadata = buildMetadata("me");

export default function Layout({ children }: { children: ReactNode }) {
  return <Document locale="me">{children}</Document>;
}
