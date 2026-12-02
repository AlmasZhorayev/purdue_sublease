import type { Metadata } from "next";
import { ListingsBrowser } from "./ListingsBrowser";

export const metadata: Metadata = { title: "Browse subleases · Purdue Sublease" };

export default function ListingsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold tracking-tight">Browse subleases</h1>
      <p className="mt-2 text-zinc-600">
        Every listing has the same structured fields, so you can filter instead of scrolling.
      </p>
      <ListingsBrowser />
    </main>
  );
}
