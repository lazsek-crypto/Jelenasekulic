import type { Metadata } from "next";
import { Document } from "@/components/document";
import { Mark } from "@/components/mark";
import "./globals.css";

export const metadata: Metadata = { title: "Page not found | Jelena Sekulić" };

export default function GlobalNotFound() {
  return (
    <Document locale="en">
      <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-start justify-center gap-6 px-6">
        <Mark className="w-20" />
        <h1 className="text-5xl tracking-tight">This page doesn’t exist.</h1>
        <p className="text-lg text-ink-muted">The link may be old or mistyped. Ova stranica ne postoji.</p>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- the 404 page has no router */}
        <a href="/" className="btn btn-filled">
          Go to the homepage
        </a>
      </main>
    </Document>
  );
}
