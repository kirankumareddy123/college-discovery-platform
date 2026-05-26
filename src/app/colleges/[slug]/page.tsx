import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollegeDetailClient } from "@/components/college/CollegeDetailClient";
import { getCollegeBySlug, MOCK_COLLEGES } from "@/lib/mock-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return MOCK_COLLEGES.map((college) => ({ slug: college.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const college = getCollegeBySlug(slug);

  if (!college) {
    return {
      title: "College not found | College Finder",
    };
  }

  return {
    title: `${college.name} | College Finder`,
    description: college.overview,
    openGraph: {
      title: `${college.name} | College Finder`,
      description: college.overview,
      images: [{ url: college.coverImage }],
    },
  };
}

export default async function CollegeDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const college = getCollegeBySlug(slug);

  if (!college) {
    notFound();
  }

  return <CollegeDetailClient college={college} />;
}
