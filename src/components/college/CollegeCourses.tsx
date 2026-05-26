import { Badge, Card, CardBody } from "@/components/ui";
import { formatCurrency } from "@/lib/format";
import { College } from "@/types";

export const CollegeCourses = ({ college }: { college: College }) => {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        {college.courses.map((course) => (
          <Card key={course.id} variant="outlined">
            <CardBody>
              <h3 className="text-lg font-bold text-gray-950">{course.name}</h3>
              <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
                <div>
                  <dt className="text-gray-500">Duration</dt>
                  <dd className="font-semibold">{course.duration}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Fees</dt>
                  <dd className="font-semibold">{formatCurrency(course.fees)}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Seats</dt>
                  <dd className="font-semibold">{course.seats}</dd>
                </div>
              </dl>
            </CardBody>
          </Card>
        ))}
      </div>
      <Card variant="outlined" className="bg-blue-50">
        <CardBody>
          <h3 className="mb-3 font-bold text-gray-950">Entrance exams</h3>
          <div className="flex flex-wrap gap-2">
            {college.examAccepted.map((exam) => (
              <Badge key={exam} variant="info">
                {exam}
              </Badge>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
};
