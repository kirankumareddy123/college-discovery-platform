"use client";

import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CollegeCard, CollegeFilters, CollegeSearchBar } from "@/components/college";
import { Badge, EmptyState, Pagination } from "@/components/ui";
import { MOCK_COLLEGES } from "@/lib/mock-data";
import { useCompareColleges } from "@/hooks/useCompareColleges";
import { useSavedColleges } from "@/hooks/useSavedColleges";
import { SearchFilters } from "@/types";

const ITEMS_PER_PAGE = 6;

function numberParam(value: string | null) {
  return value ? Number(value) : undefined;
}

function getInitialFilters(searchParams: URLSearchParams): SearchFilters {
  return {
    search: searchParams.get("search") || "",
    location: searchParams.getAll("location"),
    minFees: numberParam(searchParams.get("minFees")),
    maxFees: numberParam(searchParams.get("maxFees")),
    minRating: numberParam(searchParams.get("minRating")),
    exam: searchParams.getAll("exam"),
    ownership: (searchParams.get("ownership") as "government" | "private" | null) ?? undefined,
  };
}

export function CollegeListingClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>(() => getInitialFilters(searchParams));
  const [sort, setSort] = useState(searchParams.get("sort") || "relevance");
  const [page, setPage] = useState(searchParams.get("page") ? Number(searchParams.get("page")) : 1);
  const { savedCollegeIds, toggleSaved } = useSavedColleges();
  const { compareIds, toggleCompare, clearCompare } = useCompareColleges();

  const updateUrl = useCallback(
    (nextFilters: SearchFilters, nextSort: string, nextPage: number) => {
      const params = new URLSearchParams();
      if (nextFilters.search) params.set("search", nextFilters.search);
      nextFilters.location?.forEach((location) => params.append("location", location));
      nextFilters.exam?.forEach((exam) => params.append("exam", exam));
      if (nextFilters.minFees) params.set("minFees", String(nextFilters.minFees));
      if (nextFilters.maxFees) params.set("maxFees", String(nextFilters.maxFees));
      if (nextFilters.minRating) params.set("minRating", String(nextFilters.minRating));
      if (nextFilters.ownership) params.set("ownership", nextFilters.ownership);
      if (nextSort !== "relevance") params.set("sort", nextSort);
      if (nextPage > 1) params.set("page", String(nextPage));
      router.push(`/colleges${params.toString() ? `?${params}` : ""}`, { scroll: false });
    },
    [router]
  );

  const filteredColleges = useMemo(() => {
    const query = filters.search?.trim().toLowerCase();
    let result = MOCK_COLLEGES.filter((college) => {
      const haystack = [
        college.name,
        college.location,
        college.ownership,
        ...college.tags,
        ...college.examAccepted,
      ]
        .join(" ")
        .toLowerCase();

      if (query && !haystack.includes(query)) return false;
      if (filters.location?.length && !filters.location.some((loc) => college.location === loc)) return false;
      if (filters.exam?.length && !filters.exam.some((exam) => college.examAccepted.includes(exam))) return false;
      if (filters.ownership && college.ownership !== filters.ownership) return false;
      if (filters.minFees && college.fees < filters.minFees) return false;
      if (filters.maxFees && college.fees > filters.maxFees) return false;
      if (filters.minRating && college.rating < filters.minRating) return false;
      return true;
    });

    result = [...result].sort((a, b) => {
      if (sort === "rating-desc") return b.rating - a.rating;
      if (sort === "fees-asc") return a.fees - b.fees;
      if (sort === "placement-desc") return b.placements.placementRate - a.placements.placementRate;
      if (sort === "name-asc") return a.name.localeCompare(b.name);
      return b.rating - a.rating;
    });

    return result;
  }, [filters, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredColleges.length / ITEMS_PER_PAGE));
  const paginatedColleges = filteredColleges.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);
  const selectedColleges = MOCK_COLLEGES.filter((college) => compareIds.includes(college.id));

  const handleFiltersChange = (nextFilters: SearchFilters) => {
    setFilters(nextFilters);
    setPage(1);
    updateUrl(nextFilters, sort, 1);
  };

  const handleSortChange = (nextSort: string) => {
    setSort(nextSort);
    setPage(1);
    updateUrl(filters, nextSort, 1);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    updateUrl(filters, sort, nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeChipLabels = [
    filters.search && `Search: ${filters.search}`,
    filters.ownership && `Type: ${filters.ownership}`,
    filters.minRating && `Rating: ${filters.minRating}+`,
    filters.minFees && `Min fees: ${filters.minFees}`,
    filters.maxFees && `Max fees: ${filters.maxFees}`,
    ...(filters.location ?? []),
    ...(filters.exam ?? []),
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-950 md:text-4xl">Browse colleges</h1>
              <p className="mt-1 text-gray-600">
                {filteredColleges.length} colleges matched across fees, exams, ratings, and outcomes.
              </p>
            </div>
            <button
              onClick={() => setFiltersOpen((open) => !open)}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white md:hidden"
            >
              {filtersOpen ? "Hide filters" : "Show filters"}
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 md:grid-cols-[280px_1fr] lg:px-8">
        <CollegeFilters
          filters={filters}
          onFiltersChange={handleFiltersChange}
          isOpen={filtersOpen}
          onClose={() => setFiltersOpen(false)}
        />

        <main>
          <div className="mb-4 rounded-lg border border-gray-200 bg-white p-4">
            <CollegeSearchBar
              searchValue={filters.search}
              sortValue={sort}
              onSearchChange={(search) => handleFiltersChange({ ...filters, search })}
              onSortChange={handleSortChange}
            />
            {activeChipLabels.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {activeChipLabels.map((label) => (
                  <Badge key={String(label)} variant="secondary" size="sm">
                    {label}
                  </Badge>
                ))}
                <button
                  onClick={() => handleFiltersChange({})}
                  className="text-sm font-semibold text-blue-700 hover:text-blue-900"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>

          {filteredColleges.length === 0 ? (
            <div className="rounded-lg border border-dashed border-gray-300 bg-white">
              <EmptyState
                title="No colleges found"
                description="Try a broader search, remove a filter, or sort by rating to restart discovery."
              />
            </div>
          ) : (
            <>
              <div className="grid gap-5 lg:grid-cols-2">
                {paginatedColleges.map((college) => (
                  <CollegeCard
                    key={college.id}
                    college={college}
                    onSave={toggleSaved}
                    onCompare={toggleCompare}
                    isSaved={savedCollegeIds.includes(college.id)}
                    isSelected={compareIds.includes(college.id)}
                  />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-8 flex justify-center">
                  <Pagination currentPage={page} totalPages={totalPages} onPageChange={handlePageChange} />
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {compareIds.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white p-3 shadow-2xl">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-950">
                {compareIds.length} selected for comparison
              </p>
              <p className="line-clamp-1 text-xs text-gray-600">
                {selectedColleges.map((college) => college.name).join(" | ")}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:flex">
              <button onClick={clearCompare} className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-semibold">
                Clear
              </button>
              <Link
                href={`/compare?ids=${compareIds.join(",")}`}
                className="rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-semibold text-white"
              >
                Compare
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
