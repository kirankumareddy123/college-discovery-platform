import { Card, CardBody } from "@/components/ui";
import { formatCurrency } from "@/lib/format";
import { College } from "@/types";

export const CollegePlacements = ({ college }: { college: College }) => {
  const { placements } = college;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["Average package", formatCurrency(placements.averagePackage)],
          ["Highest package", formatCurrency(placements.highestPackage)],
          ["Placement rate", `${placements.placementRate}%`],
        ].map(([label, value]) => (
          <Card key={label} variant="elevated">
            <CardBody>
              <p className="text-sm text-gray-500">{label}</p>
              <p className="mt-1 text-3xl font-bold text-gray-950">{value}</p>
            </CardBody>
          </Card>
        ))}
      </div>

      <Card variant="outlined">
        <CardBody>
          <div className="mb-3 flex items-center justify-between gap-4">
            <h3 className="font-bold text-gray-950">Placement rate</h3>
            <span className="text-sm font-semibold text-gray-700">{placements.placementRate}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-gray-100">
            <div className="h-full rounded-full bg-green-600" style={{ width: `${placements.placementRate}%` }} />
          </div>
        </CardBody>
      </Card>

      <Card variant="outlined">
        <CardBody>
          <h3 className="mb-4 font-bold text-gray-950">Top recruiters</h3>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {placements.topRecruiters.map((recruiter) => (
              <div key={recruiter} className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm font-semibold">
                {recruiter}
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
};
