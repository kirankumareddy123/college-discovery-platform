import { Skeleton } from "@/components/ui";

export default function CollegeDetailLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Skeleton height="340px" />
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <Skeleton height="520px" />
        <Skeleton height="260px" />
      </div>
    </div>
  );
}
