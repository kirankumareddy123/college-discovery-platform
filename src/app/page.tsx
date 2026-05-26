import Link from "next/link";
import Image from "next/image";
import { Badge, Button, Card, CardBody } from "@/components/ui";
import { formatCurrency } from "@/lib/format";
import { MOCK_COLLEGES } from "@/lib/mock-data";

export default function Home() {
  const featuredColleges = MOCK_COLLEGES.slice(0, 3);

  return (
    <div className="bg-gray-50">
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 md:grid-cols-[1fr_420px] md:py-14 lg:px-8">
          <div className="flex flex-col justify-center">
            <Badge className="w-fit">College decisions, clearer</Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-950 md:text-6xl">
              Find the college that fits your outcomes and budget.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-600">
              Search colleges, compare fees and placements, and save a shortlist you can return to while deciding.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/colleges">
                <Button size="lg" className="w-full sm:w-auto">
                  Browse colleges
                </Button>
              </Link>
              <Link href="/compare">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Compare options
                </Button>
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md">
            <Image
              src={featuredColleges[0].coverImage}
              alt={`${featuredColleges[0].name} campus`}
              width={840}
              height={448}
              className="h-56 w-full object-cover"
            />
            <div className="p-5">
              <p className="text-sm font-semibold text-blue-700">Featured college</p>
              <h2 className="mt-1 text-xl font-bold text-gray-950">{featuredColleges[0].name}</h2>
              <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
                <div>
                  <dt className="text-gray-500">Rating</dt>
                  <dd className="font-bold">{featuredColleges[0].rating.toFixed(1)}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Fees</dt>
                  <dd className="font-bold">{formatCurrency(featuredColleges[0].fees)}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Placed</dt>
                  <dd className="font-bold">{featuredColleges[0].placements.placementRate}%</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Top rated", "/colleges?sort=rating-desc"],
            ["Affordable", "/colleges?sort=fees-asc"],
            ["Best placements", "/colleges?sort=placement-desc"],
            ["Government colleges", "/colleges?ownership=government"],
          ].map(([label, href]) => (
            <Link key={href} href={href} className="rounded-lg border border-gray-200 bg-white p-4 font-semibold text-gray-800 hover:border-blue-300">
              {label}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-950 md:text-3xl">Featured colleges</h2>
            <p className="mt-1 text-gray-600">A quick scan of popular options.</p>
          </div>
          <Link href="/colleges" className="text-sm font-semibold text-blue-700">
            View all
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {featuredColleges.map((college) => (
            <Link key={college.id} href={`/colleges/${college.slug}`}>
              <Card variant="elevated" className="h-full overflow-hidden">
                <Image
                  src={college.coverImage}
                  alt={`${college.name} campus`}
                  width={640}
                  height={288}
                  className="h-36 w-full object-cover"
                />
                <CardBody>
                  <h3 className="line-clamp-2 font-bold text-gray-950">{college.name}</h3>
                  <p className="mt-1 text-sm text-gray-600">{college.location}</p>
                  <div className="mt-3 flex gap-2">
                    <Badge size="sm">Rating {college.rating.toFixed(1)}</Badge>
                    <Badge variant="secondary" size="sm">
                      {formatCurrency(college.fees)}
                    </Badge>
                  </div>
                </CardBody>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
