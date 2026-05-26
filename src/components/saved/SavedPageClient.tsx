"use client";

import Link from "next/link";
import { CollegeCard } from "@/components/college";
import { Button, EmptyState } from "@/components/ui";
import { useCompareColleges } from "@/hooks/useCompareColleges";
import { useSavedColleges } from "@/hooks/useSavedColleges";
import { getCollegeById } from "@/lib/mock-data";
import { College } from "@/types";

function isCollege(college: College | undefined): college is College {
  return Boolean(college);
}

export function SavedPageClient() {
  const { savedCollegeIds, toggleSaved, clearSaved } = useSavedColleges();
  const { compareIds, toggleCompare } = useCompareColleges();
  const colleges = savedCollegeIds.map(getCollegeById).filter(isCollege);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-950 md:text-4xl">Saved colleges</h1>
            <p className="mt-1 text-gray-600">Your shortlist stays in this browser for quick review.</p>
          </div>
          {colleges.length > 0 && (
            <Button variant="ghost" onClick={clearSaved}>
              Clear saved
            </Button>
          )}
        </div>

        {colleges.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-300 bg-white">
            <EmptyState
              title="No saved colleges yet"
              description="Save colleges from listing or detail pages to build your shortlist."
            />
            <div className="pb-10 text-center">
              <Link href="/colleges">
                <Button>Browse colleges</Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {colleges.map((college) => (
              <CollegeCard
                key={college.id}
                college={college}
                onSave={toggleSaved}
                onCompare={toggleCompare}
                isSaved
                isSelected={compareIds.includes(college.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
