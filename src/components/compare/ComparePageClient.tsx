"use client";

import Link from "next/link";
import { useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Badge, Button, Card, CardBody, EmptyState } from "@/components/ui";
import { useCompareColleges } from "@/hooks/useCompareColleges";
import { useSavedColleges } from "@/hooks/useSavedColleges";
import { formatCurrency } from "@/lib/format";
import { getCollegeById, MOCK_COLLEGES } from "@/lib/mock-data";
import { College } from "@/types";

function isCollege(college: College | undefined): college is College {
  return Boolean(college);
}

export function ComparePageClient() {
  const searchParams = useSearchParams();
  const initialIds = useMemo(() => searchParams.get("ids")?.split(",").filter(Boolean) ?? [], [searchParams]);
  const { compareIds, setCompareIds, removeCompare, toggleCompare, clearCompare } = useCompareColleges(initialIds);
  const { savedCollegeIds, toggleSaved } = useSavedColleges();

  useEffect(() => {
    if (initialIds.length) {
      setCompareIds(initialIds.slice(0, 3));
    }
  }, [initialIds, setCompareIds]);

  const colleges = compareIds.map(getCollegeById).filter(isCollege);
  const candidates = MOCK_COLLEGES.filter((college) => !compareIds.includes(college.id));

  const rows: Array<[string, (id: string) => string | undefined]> = [
    ["Location", (id: string) => getCollegeById(id)?.location],
    ["Fees", (id: string) => formatCurrency(getCollegeById(id)?.fees ?? 0)],
    ["Rating", (id: string) => `${getCollegeById(id)?.rating.toFixed(1)}/5`],
    ["Placement rate", (id: string) => `${getCollegeById(id)?.placements.placementRate}%`],
    ["Avg package", (id: string) => formatCurrency(getCollegeById(id)?.placements.averagePackage ?? 0)],
    ["Ownership", (id: string) => getCollegeById(id)?.ownership],
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-950 md:text-4xl">Compare colleges</h1>
            <p className="mt-1 text-gray-600">Compare up to three colleges by affordability, outcomes, and fit.</p>
          </div>
          {compareIds.length > 0 && (
            <Button variant="ghost" onClick={clearCompare}>
              Clear comparison
            </Button>
          )}
        </div>

        <Card className="mb-6">
          <CardBody>
            <h2 className="mb-3 font-bold text-gray-950">Add colleges</h2>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {candidates.slice(0, 8).map((college) => (
                <button
                  key={college.id}
                  onClick={() => toggleCompare(college.id)}
                  disabled={compareIds.length >= 3}
                  className="min-w-56 rounded-lg border border-gray-200 bg-white p-3 text-left text-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span className="font-semibold text-gray-950">{college.name}</span>
                  <span className="mt-1 block text-xs text-gray-500">{college.location}</span>
                </button>
              ))}
            </div>
          </CardBody>
        </Card>

        {compareIds.length < 2 ? (
          <div className="rounded-lg border border-dashed border-gray-300 bg-white">
            <EmptyState
              title="Select at least two colleges"
              description="Add one more college to unlock the side-by-side comparison."
            />
          </div>
        ) : (
          <>
            <div className="hidden overflow-hidden rounded-lg border border-gray-200 bg-white md:block">
              <table className="w-full table-fixed text-left text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="w-44 px-4 py-3 font-semibold text-gray-700">Metric</th>
                    {colleges.map((college) => (
                      <th key={college.id} className="px-4 py-3 align-top">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <Link href={`/colleges/${college.slug}`} className="font-bold text-gray-950 hover:text-blue-700">
                              {college.name}
                            </Link>
                            <p className="mt-1 text-xs text-gray-500">{college.location}</p>
                          </div>
                          <button onClick={() => removeCompare(college.id)} className="text-xs font-semibold text-gray-500">
                            Remove
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([label, getValue]) => (
                    <tr key={String(label)} className="border-t border-gray-100">
                      <th className="bg-gray-50 px-4 py-4 font-semibold text-gray-700">{label}</th>
                      {compareIds.map((id) => (
                        <td key={id} className="px-4 py-4 font-medium text-gray-950">
                          {typeof getValue === "function" ? getValue(id) : ""}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-4 md:hidden">
              {colleges.map((college) => (
                <Card key={college.id} variant="elevated">
                  <CardBody>
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <div>
                        <h2 className="font-bold text-gray-950">{college.name}</h2>
                        <p className="text-sm text-gray-500">{college.location}</p>
                      </div>
                      <button onClick={() => removeCompare(college.id)} className="text-sm font-semibold text-gray-500">
                        Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <Badge variant="secondary">Fees {formatCurrency(college.fees)}</Badge>
                      <Badge>Rating {college.rating.toFixed(1)}</Badge>
                      <Badge variant="success">{college.placements.placementRate}% placed</Badge>
                      <Badge variant="info">{formatCurrency(college.placements.averagePackage)} avg</Badge>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>

            <div className="mt-6 rounded-lg border border-gray-200 bg-white p-4">
              <Button
                variant="outline"
                onClick={() => colleges.forEach((college) => !savedCollegeIds.includes(college.id) && toggleSaved(college.id))}
              >
                Save compared colleges
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
