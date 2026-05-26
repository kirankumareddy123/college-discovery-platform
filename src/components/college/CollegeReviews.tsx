import { Badge, Card, CardBody } from "@/components/ui";
import { College } from "@/types";

export const CollegeReviews = ({ college }: { college: College }) => {
  const averageRating =
    college.reviews.length > 0
      ? college.reviews.reduce((sum, review) => sum + review.rating, 0) / college.reviews.length
      : 0;

  return (
    <div className="space-y-4">
      <Card variant="elevated">
        <CardBody>
          <p className="text-sm text-gray-500">Student review score</p>
          <p className="mt-1 text-4xl font-bold text-gray-950">{averageRating.toFixed(1)}</p>
          <p className="mt-1 text-sm text-gray-600">Based on {college.reviews.length} reviews</p>
        </CardBody>
      </Card>

      {college.reviews.map((review) => (
        <Card key={review.id} variant="outlined">
          <CardBody>
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <h3 className="font-bold text-gray-950">{review.title}</h3>
                <p className="text-sm text-gray-500">
                  {review.author} | {new Date(review.date).toLocaleDateString("en-IN")}
                </p>
              </div>
              <Badge>{review.rating}/5</Badge>
            </div>
            <p className="text-sm leading-6 text-gray-700">{review.body}</p>
          </CardBody>
        </Card>
      ))}
    </div>
  );
};
