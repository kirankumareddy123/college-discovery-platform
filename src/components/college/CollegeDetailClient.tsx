"use client";

import { CollegeCourses, CollegeHero, CollegePlacements, CollegeReviews } from "@/components/college";
import { Card, CardBody, Tabs } from "@/components/ui";
import { useCompareColleges } from "@/hooks/useCompareColleges";
import { useSavedColleges } from "@/hooks/useSavedColleges";
import { College } from "@/types";

export function CollegeDetailClient({ college }: { college: College }) {
  const { savedCollegeIds, toggleSaved } = useSavedColleges();
  const { toggleCompare, compareIds } = useCompareColleges();
  const isSaved = savedCollegeIds.includes(college.id);
  const isCompared = compareIds.includes(college.id);

  return (
    <>
      <CollegeHero college={college} onSave={() => toggleSaved(college.id)} isSaved={isSaved} />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <main className="rounded-lg border border-gray-200 bg-white p-4 md:p-6">
            <Tabs
              tabs={[
                {
                  id: "overview",
                  label: "Overview",
                  content: (
                    <div className="space-y-5">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-950">Overview</h2>
                        <p className="mt-3 leading-7 text-gray-700">{college.overview}</p>
                      </div>
                      <div className="grid gap-3 md:grid-cols-2">
                        {college.tags.map((tag) => (
                          <div key={tag} className="rounded-lg border border-gray-200 bg-gray-50 p-4 font-semibold">
                            {tag}
                          </div>
                        ))}
                      </div>
                    </div>
                  ),
                },
                { id: "courses", label: "Courses", content: <CollegeCourses college={college} /> },
                { id: "placements", label: "Placements", content: <CollegePlacements college={college} /> },
                { id: "reviews", label: "Reviews", content: <CollegeReviews college={college} /> },
              ]}
            />
          </main>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <Card variant="elevated">
              <CardBody>
                <h2 className="text-lg font-bold text-gray-950">Decision checklist</h2>
                <ul className="mt-4 space-y-3 text-sm text-gray-700">
                  <li>Placement rate: {college.placements.placementRate}%</li>
                  <li>Accepted exams: {college.examAccepted.join(", ")}</li>
                  <li>Courses available: {college.courses.length}</li>
                  <li>Reviews available: {college.reviews.length}</li>
                </ul>
              </CardBody>
            </Card>

            <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-gray-200 bg-white p-3 lg:static lg:block lg:space-y-2 lg:border-0 lg:bg-transparent lg:p-0">
              <button
                onClick={() => toggleSaved(college.id)}
                className="rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white lg:w-full"
              >
                {isSaved ? "Saved" : "Save college"}
              </button>
              <button
                onClick={() => toggleCompare(college.id)}
                className="rounded-lg border border-blue-600 bg-white px-4 py-3 text-sm font-semibold text-blue-700 lg:w-full"
              >
                {isCompared ? "Remove compare" : "Add compare"}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
