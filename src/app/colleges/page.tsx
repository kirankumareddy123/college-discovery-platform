import { Suspense } from "react";
import type { Metadata } from "next";
import { CollegeListingClient } from "@/components/college/CollegeListingClient";
import { Skeleton } from "@/components/ui";

export const metadata: Metadata = {
  title: "Browse Colleges | College Finder",
  description: "Search, filter, sort, save, and compare colleges by fees, ratings, exams, and placement outcomes.",
  openGraph: {
    title: "Browse Colleges | College Finder",
    description: "Explore colleges with decision-focused search filters and comparison tools.",
  },
};

export default function CollegesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 md:grid-cols-[280px_1fr]">
          <Skeleton height="520px" />
          <div className="space-y-4">
            <Skeleton height="88px" />
            <Skeleton height="220px" count={3} />
          </div>
        </div>
      }
    >
      <CollegeListingClient />
    </Suspense>
  );
}
