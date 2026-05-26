import type { Metadata } from "next";
import { SavedPageClient } from "@/components/saved/SavedPageClient";

export const metadata: Metadata = {
  title: "Saved Colleges | College Finder",
  description: "Review colleges you saved while shortlisting your options.",
};

export default function SavedPage() {
  return <SavedPageClient />;
}
