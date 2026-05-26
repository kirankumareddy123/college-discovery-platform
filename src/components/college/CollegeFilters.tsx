"use client";

import { SearchFilters } from "@/types";
import { Badge, Button, Input } from "@/components/ui";
import { formatCurrency } from "@/lib/format";

interface CollegeFiltersProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const LOCATIONS = [
  "Mumbai, Maharashtra",
  "New Delhi",
  "Tiruchirappalli, Tamil Nadu",
  "Pilani, Rajasthan",
  "Manipal, Karnataka",
  "Chennai, Tamil Nadu",
  "Vellore, Tamil Nadu",
];

const EXAMS = ["JEE Advanced", "JEE Main", "BITSAT", "VITEEE", "SRMJEEE", "CUET", "MET"];

function hasFilters(filters: SearchFilters) {
  return Boolean(
    filters.search ||
      filters.location?.length ||
      filters.exam?.length ||
      filters.ownership ||
      filters.minFees ||
      filters.maxFees ||
      filters.minRating
  );
}

export const CollegeFilters = ({
  filters,
  onFiltersChange,
  isOpen = true,
  onClose,
}: CollegeFiltersProps) => {
  const updateFilter = <K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const toggleArrayValue = (key: "location" | "exam", value: string) => {
    const current = filters[key] ?? [];
    const next = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];

    updateFilter(key, next.length ? next : undefined);
  };

  const active = hasFilters(filters);

  return (
    <aside
      className={`rounded-lg border border-gray-200 bg-white p-4 md:sticky md:top-24 ${
        isOpen ? "block" : "hidden md:block"
      }`}
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-gray-950">Filters</h2>
        <div className="flex items-center gap-2">
          {active && (
            <button
              onClick={() => onFiltersChange({})}
              className="text-sm font-semibold text-blue-700 hover:text-blue-900"
            >
              Clear all
            </button>
          )}
          {onClose && (
            <button onClick={onClose} className="text-sm font-semibold text-gray-500 md:hidden">
              Close
            </button>
          )}
        </div>
      </div>

      <div className="space-y-6">
        <section>
          <h3 className="mb-3 text-sm font-semibold text-gray-800">Ownership</h3>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "Government", value: "government" as const },
              { label: "Private", value: "private" as const },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() =>
                  updateFilter("ownership", filters.ownership === option.value ? undefined : option.value)
                }
                className={`rounded-lg border px-3 py-2 text-sm font-semibold ${
                  filters.ownership === option.value
                    ? "border-blue-600 bg-blue-50 text-blue-800"
                    : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </section>

        <section>
          <h3 className="mb-3 text-sm font-semibold text-gray-800">Minimum rating</h3>
          <Input
            type="range"
            min="0"
            max="5"
            step="0.1"
            value={filters.minRating ?? 0}
            onChange={(event) =>
              updateFilter("minRating", event.target.value ? Number(event.target.value) : undefined)
            }
          />
          <p className="mt-1 text-xs text-gray-500">
            {filters.minRating ? `${filters.minRating.toFixed(1)} and above` : "Any rating"}
          </p>
        </section>

        <section>
          <h3 className="mb-3 text-sm font-semibold text-gray-800">Annual fees</h3>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              placeholder="Min"
              value={filters.minFees ?? ""}
              onChange={(event) =>
                updateFilter("minFees", event.target.value ? Number(event.target.value) : undefined)
              }
            />
            <Input
              type="number"
              placeholder="Max"
              value={filters.maxFees ?? ""}
              onChange={(event) =>
                updateFilter("maxFees", event.target.value ? Number(event.target.value) : undefined)
              }
            />
          </div>
          {(filters.minFees || filters.maxFees) && (
            <p className="mt-2 text-xs text-gray-500">
              {formatCurrency(filters.minFees ?? 0)} to {formatCurrency(filters.maxFees ?? 1000000)}
            </p>
          )}
        </section>

        <section>
          <h3 className="mb-3 text-sm font-semibold text-gray-800">Location</h3>
          <div className="space-y-2">
            {LOCATIONS.map((location) => (
              <label key={location} className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={(filters.location ?? []).includes(location)}
                  onChange={() => toggleArrayValue("location", location)}
                  className="h-4 w-4 rounded border-gray-300"
                />
                <span>{location}</span>
              </label>
            ))}
          </div>
        </section>

        <section>
          <h3 className="mb-3 text-sm font-semibold text-gray-800">Exam accepted</h3>
          <div className="flex flex-wrap gap-2">
            {EXAMS.map((exam) => (
              <button key={exam} onClick={() => toggleArrayValue("exam", exam)}>
                <Badge variant={(filters.exam ?? []).includes(exam) ? "primary" : "secondary"}>{exam}</Badge>
              </button>
            ))}
          </div>
        </section>

        {active && (
          <Button variant="ghost" className="w-full" onClick={() => onFiltersChange({})}>
            Reset filters
          </Button>
        )}
      </div>
    </aside>
  );
};
