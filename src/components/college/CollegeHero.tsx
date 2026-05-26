"use client";

import Link from "next/link";
import Image from "next/image";
import { Badge, Button } from "@/components/ui";
import { formatCurrency } from "@/lib/format";
import { College } from "@/types";

interface CollegeHeroProps {
  college: College;
  onSave?: () => void;
  isSaved?: boolean;
}

export const CollegeHero = ({ college, onSave, isSaved = false }: CollegeHeroProps) => {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_420px] lg:px-8">
        <div>
          <Link href="/colleges" className="mb-4 inline-block text-sm font-semibold text-blue-700">
            Back to colleges
          </Link>
          <div className="mb-4 flex flex-wrap gap-2">
            <Badge>Rating {college.rating.toFixed(1)}</Badge>
            <Badge variant="secondary">
              {college.ownership === "government" ? "Government" : "Private"}
            </Badge>
            <Badge variant="success">Verified data</Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-950 md:text-5xl">{college.name}</h1>
          <p className="mt-3 text-lg text-gray-600">{college.location}</p>
          <p className="mt-5 max-w-3xl text-base leading-7 text-gray-700">{college.overview}</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href={`/compare?ids=${college.id}`}>
              <Button size="lg" className="w-full sm:w-auto">
                Compare college
              </Button>
            </Link>
            <Button
              type="button"
              variant={isSaved ? "secondary" : "outline"}
              size="lg"
              className="w-full sm:w-auto"
              onClick={onSave}
            >
              {isSaved ? "Saved" : "Save college"}
            </Button>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
          <Image
            src={college.coverImage}
            alt={`${college.name} campus`}
            width={840}
            height={512}
            className="h-64 w-full object-cover"
          />
          <dl className="grid grid-cols-2 gap-px bg-gray-200 text-sm">
            {[
              ["Annual fees", formatCurrency(college.fees)],
              ["Avg package", formatCurrency(college.placements.averagePackage)],
              ["Highest package", formatCurrency(college.placements.highestPackage)],
              ["Placement rate", `${college.placements.placementRate}%`],
            ].map(([label, value]) => (
              <div key={label} className="bg-white p-4">
                <dt className="text-gray-500">{label}</dt>
                <dd className="mt-1 font-bold text-gray-950">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
