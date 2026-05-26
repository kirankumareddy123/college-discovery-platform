import { Suspense } from "react";
import type { Metadata } from "next";
import { ComparePageClient } from "@/components/compare/ComparePageClient";
import { Skeleton } from "@/components/ui";

export const metadata: Metadata = {
  title: "Compare Colleges | College Finder",
  description: "Compare two or three colleges side by side across fees, placements, ratings, and location.",
};

export default function ComparePage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-8"><Skeleton height="520px" /></div>}>
      <ComparePageClient />
    </Suspense>
  );
}
