"use client";

import Link from "next/link";
import Image from "next/image";
import { College } from "@/types";
import { Badge, Button, Card, CardBody } from "@/components/ui";
import { formatCurrency, formatShortLocation } from "@/lib/format";

interface CollegeCardProps {
  college: College;
  onSave?: (collegeId: string) => void;
  onCompare?: (collegeId: string) => void;
  isSaved?: boolean;
  isSelected?: boolean;
}

export const CollegeCard = ({
  college,
  onSave,
  onCompare,
  isSaved = false,
  isSelected = false,
}: CollegeCardProps) => {
  return (
    <Card
      variant="elevated"
      className={`overflow-hidden transition-all ${isSelected ? "ring-2 ring-blue-500" : ""}`}
    >
      <Link href={`/colleges/${college.slug}`} className="block">
        <Image
          src={college.coverImage}
          alt={`${college.name} campus`}
          width={640}
          height={240}
          className="h-36 w-full object-cover"
        />
      </Link>

      <CardBody className="space-y-4">
        <div>
          <Link href={`/colleges/${college.slug}`}>
            <h3 className="line-clamp-2 text-lg font-bold text-gray-950 hover:text-blue-700">
              {college.name}
            </h3>
          </Link>
          <p className="mt-1 text-sm text-gray-600">{college.location}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge size="sm">Rating {college.rating.toFixed(1)}</Badge>
          <Badge variant="secondary" size="sm">
            {college.ownership === "government" ? "Government" : "Private"}
          </Badge>
          {college.placements.placementRate >= 95 && (
            <Badge variant="success" size="sm">
              Strong placements
            </Badge>
          )}
        </div>

        <dl className="grid grid-cols-3 gap-2 border-y border-gray-100 py-3 text-sm">
          <div>
            <dt className="text-gray-500">Fees</dt>
            <dd className="font-semibold text-gray-950">{formatCurrency(college.fees)}</dd>
          </div>
          <div>
            <dt className="text-gray-500">Package</dt>
            <dd className="font-semibold text-gray-950">
              {formatCurrency(college.placements.averagePackage)}
            </dd>
          </div>
          <div>
            <dt className="text-gray-500">City</dt>
            <dd className="font-semibold text-gray-950">{formatShortLocation(college.location)}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-1.5">
          {college.examAccepted.map((exam) => (
            <Badge key={exam} variant="info" size="sm">
              {exam}
            </Badge>
          ))}
        </div>

        <div className="grid grid-cols-[1fr_auto_auto] gap-2">
          <Link href={`/colleges/${college.slug}`}>
            <Button variant="outline" className="w-full">
              Details
            </Button>
          </Link>
          {onSave && (
            <button
              onClick={() => onSave(college.id)}
              className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                isSaved
                  ? "bg-rose-100 text-rose-700 hover:bg-rose-200"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              aria-pressed={isSaved}
            >
              {isSaved ? "Saved" : "Save"}
            </button>
          )}
          {onCompare && (
            <button
              onClick={() => onCompare(college.id)}
              className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                isSelected
                  ? "bg-blue-100 text-blue-700 hover:bg-blue-200"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              aria-pressed={isSelected}
            >
              {isSelected ? "Added" : "Compare"}
            </button>
          )}
        </div>
      </CardBody>
    </Card>
  );
};
