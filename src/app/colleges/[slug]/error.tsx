"use client";

import Link from "next/link";
import { Button, EmptyState } from "@/components/ui";

export default function CollegeDetailError() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <EmptyState
        title="We could not load this college"
        description="The page hit an unexpected state. Return to browsing and try another college."
      />
      <div className="mt-4 text-center">
        <Link href="/colleges">
          <Button>Browse colleges</Button>
        </Link>
      </div>
    </div>
  );
}
