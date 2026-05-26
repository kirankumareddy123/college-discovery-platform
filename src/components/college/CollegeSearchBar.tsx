"use client";

import { useEffect, useState } from "react";
import { Input, Select, SelectOption } from "@/components/ui";

interface CollegeSearchBarProps {
  onSearchChange: (query: string) => void;
  onSortChange: (sort: string) => void;
  searchValue?: string;
  sortValue?: string;
}

const SORT_OPTIONS: SelectOption[] = [
  { label: "Relevance", value: "relevance" },
  { label: "Rating: High to Low", value: "rating-desc" },
  { label: "Fees: Low to High", value: "fees-asc" },
  { label: "Placements: High to Low", value: "placement-desc" },
  { label: "Name: A to Z", value: "name-asc" },
];

export const CollegeSearchBar = ({
  onSearchChange,
  onSortChange,
  searchValue = "",
  sortValue = "relevance",
}: CollegeSearchBarProps) => {
  const [localSearch, setLocalSearch] = useState(searchValue);

  useEffect(() => {
    const timer = window.setTimeout(() => onSearchChange(localSearch), 300);
    return () => window.clearTimeout(timer);
  }, [localSearch, onSearchChange]);

  return (
    <div className="grid gap-3 md:grid-cols-[1fr_240px]">
      <div className="relative">
        <Input
          type="text"
          placeholder="Search by college, city, exam, or tag"
          value={localSearch}
          onChange={(event) => setLocalSearch(event.target.value)}
          className="pr-16"
        />
        {localSearch && (
          <button
            onClick={() => setLocalSearch("")}
            className="absolute right-3 top-2.5 text-sm font-semibold text-gray-500 hover:text-gray-900"
            aria-label="Clear search"
          >
            Clear
          </button>
        )}
      </div>

      <Select options={SORT_OPTIONS} value={sortValue} onChange={(event) => onSortChange(event.target.value)} />
    </div>
  );
};
