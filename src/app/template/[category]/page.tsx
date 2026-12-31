import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import FramerBadge from "@/components/FramerBadge";

const CATEGORY_NAMES: Record<string, string> = {
  "developers-it": "Developers & IT Professionals",
  "students-graduates": "Students & Graduates",
  "graphic-designers": "Graphic Designers",
  "ui-ux-designers": "UI/UX Designers",
  "freelancers-consultants": "Freelancers & Consultants",
  "videographers-filmmakers": "Videographers & Filmmakers",
  "video-editors": "Video Editors",
  "artists-illustrators": "Artists & Illustrators",
  "tattoo-artists": "Tattoo Artists",
  "fashion-designers-stylists": "Fashion Designers & Stylists",
  "models-actors": "Models & Actors",
  "architects-interior-designers": "Architects & Interior Designers",
  "musicians-performers": "Musicians & Performers",
  "writers-authors": "Writers & Authors",
  "marketing-professionals": "Marketing Professionals",
  "teachers-coaches": "Teachers & Coaches",
};

const TEMPLATE_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export function generateStaticParams() {
  return Object.keys(CATEGORY_NAMES).map((category) => ({ category }));
}

export default async function CategoryTemplatesIndexPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const categoryName = CATEGORY_NAMES[category];

  if (!categoryName) {
    notFound();
  }

  const ids =
    category === "video-editors" ? [...TEMPLATE_IDS, 11, 12] : TEMPLATE_IDS;
  const maxId = ids[ids.length - 1];

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f7] relative">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 sm:px-10 lg:px-14 flex flex-col items-center justify-center text-center py-20">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500 mb-3">
          {categoryName} Endpoints
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 leading-[1.08]">
          {categoryName} Templates (1–{maxId})
        </h1>
        <p className="mt-4 text-neutral-600 text-base sm:text-lg max-w-xl">
          Choose any {categoryName} template endpoint from 1 to {maxId} below or
          from the Template dropdown in the navigation bar.
        </p>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-5 gap-3 w-full max-w-2xl">
          {ids.map((num) => (
            <Link
              key={num}
              href={`/template/${category}/${num}`}
              className="group bg-white border border-neutral-200/80 hover:border-neutral-900 rounded-2xl p-4 flex flex-col items-center justify-center gap-1 shadow-xs hover:shadow-md transition-all"
            >
              <span className="text-2xl font-bold text-neutral-900 tabular-nums">
                {num}
              </span>
              <span className="text-[10px] font-mono text-neutral-400 group-hover:text-neutral-600">
                /{category}/{num}
              </span>
            </Link>
          ))}
        </div>
      </main>

      <FramerBadge />
    </div>
  );
}
