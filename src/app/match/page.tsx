import type { Metadata } from "next";
import { Matcher } from "./Matcher";

export const metadata: Metadata = { title: "Find my match · Purdue Sublease" };

export default function MatchPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold tracking-tight">Find my match</h1>
      <p className="mt-2 max-w-2xl text-zinc-600">
        Tell us what you need. Every listing gets a 0–100 score from your dates, true monthly cost, walking time
        to your buildings, and fit, minus a penalty for scam flags. Results update as you type.
      </p>
      <Matcher />
    </main>
  );
}
