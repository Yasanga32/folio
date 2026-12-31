import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import FramerBadge from "@/components/FramerBadge";
import DeveloperTemplateOneShowcase from "@/components/templates/developers/DeveloperTemplateOneShowcase";
import DeveloperTemplateTwoShowcase from "@/components/templates/developers/DeveloperTemplateTwoShowcase";
import DeveloperTemplateThreeShowcase from "@/components/templates/developers/DeveloperTemplateThreeShowcase";
import DeveloperTemplateFourShowcase from "@/components/templates/developers/DeveloperTemplateFourShowcase";
import DeveloperTemplateFiveShowcase from "@/components/templates/developers/DeveloperTemplateFiveShowcase";
import VideoEditorTemplateOneShowcase from "@/components/templates/video-editors/VideoEditorTemplateOneShowcase";
import VideoEditorTemplateTwoShowcase from "@/components/templates/video-editors/VideoEditorTemplateTwoShowcase";
import VideoEditorTemplateThreeShowcase from "@/components/templates/video-editors/VideoEditorTemplateThreeShowcase";
import VideoEditorTemplateFourShowcase from "@/components/templates/video-editors/VideoEditorTemplateFourShowcase";
import VideoEditorTemplateFiveShowcase from "@/components/templates/video-editors/VideoEditorTemplateFiveShowcase";
import VideoEditorTemplateSixShowcase from "@/components/templates/video-editors/VideoEditorTemplateSixShowcase";
import VideoEditorTemplateSevenShowcase from "@/components/templates/video-editors/VideoEditorTemplateSevenShowcase";
import VideoEditorTemplateEightShowcase from "@/components/templates/video-editors/VideoEditorTemplateEightShowcase";
import VideoEditorTemplateNineShowcase from "@/components/templates/video-editors/VideoEditorTemplateNineShowcase";
import VideoEditorTemplateTenShowcase from "@/components/templates/video-editors/VideoEditorTemplateTenShowcase";
import VideoEditorTemplateElevenShowcase from "@/components/templates/video-editors/VideoEditorTemplateElevenShowcase";
import VideoEditorTemplateTwelveShowcase from "@/components/templates/video-editors/VideoEditorTemplateTwelveShowcase";
import TattooArtistTemplateOneShowcase from "@/components/templates/tattoo-artists/TattooArtistTemplateOneShowcase";
import TattooArtistTemplateTwoShowcase from "@/components/templates/tattoo-artists/TattooArtistTemplateTwoShowcase";
import TattooArtistTemplateThreeShowcase from "@/components/templates/tattoo-artists/TattooArtistTemplateThreeShowcase";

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

const TEMPLATE_IDS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];

function getTemplateIdsForCategory(category: string): string[] {
  return category === "video-editors"
    ? [...TEMPLATE_IDS, "11", "12"]
    : TEMPLATE_IDS;
}

export function generateStaticParams() {
  const params: { category: string; id: string }[] = [];
  for (const category of Object.keys(CATEGORY_NAMES)) {
    for (const id of getTemplateIdsForCategory(category)) {
      params.push({ category, id });
    }
  }
  return params;
}

export default async function CategoryTemplatePage({
  params,
}: {
  params: Promise<{ category: string; id: string }>;
}) {
  const { category, id } = await params;
  const categoryName = CATEGORY_NAMES[category];
  const validIds = getTemplateIdsForCategory(category);

  if (!categoryName || !validIds.includes(id)) {
    notFound();
  }

  if (category === "developers-it" && id === "1") {
    return <DeveloperTemplateOneShowcase />;
  }

  if (category === "developers-it" && id === "2") {
    return <DeveloperTemplateTwoShowcase />;
  }

  if (category === "developers-it" && id === "3") {
    return <DeveloperTemplateThreeShowcase />;
  }

  if (category === "developers-it" && id === "4") {
    return <DeveloperTemplateFourShowcase />;
  }

  if (category === "developers-it" && id === "5") {
    return <DeveloperTemplateFiveShowcase />;
  }

  if (category === "video-editors" && id === "1") {
    return <VideoEditorTemplateOneShowcase />;
  }

  if (category === "video-editors" && id === "2") {
    return <VideoEditorTemplateTwoShowcase />;
  }

  if (category === "video-editors" && id === "3") {
    return <VideoEditorTemplateThreeShowcase />;
  }

  if (category === "video-editors" && id === "4") {
    return <VideoEditorTemplateFourShowcase />;
  }

  if (category === "video-editors" && id === "5") {
    return <VideoEditorTemplateFiveShowcase />;
  }

  if (category === "video-editors" && id === "6") {
    return <VideoEditorTemplateSixShowcase />;
  }

  if (category === "video-editors" && id === "7") {
    return <VideoEditorTemplateSevenShowcase />;
  }

  if (category === "video-editors" && id === "8") {
    return <VideoEditorTemplateEightShowcase />;
  }

  if (category === "video-editors" && id === "9") {
    return <VideoEditorTemplateNineShowcase />;
  }

  if (category === "video-editors" && id === "10") {
    return <VideoEditorTemplateTenShowcase />;
  }

  if (category === "video-editors" && id === "11") {
    return <VideoEditorTemplateElevenShowcase />;
  }

  if (category === "video-editors" && id === "12") {
    return <VideoEditorTemplateTwelveShowcase />;
  }

  if (category === "tattoo-artists" && id === "1") {
    return <TattooArtistTemplateOneShowcase />;
  }

  if (category === "tattoo-artists" && id === "2") {
    return <TattooArtistTemplateTwoShowcase />;
  }

  if (category === "tattoo-artists" && id === "3") {
    return <TattooArtistTemplateThreeShowcase />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f7] relative">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 sm:px-10 lg:px-14 flex flex-col items-center justify-center text-center py-16 sm:py-20">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-neutral-200/80 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600 shadow-xs mb-4">
          <span>
            {categoryName} #{id}
          </span>
          <span className="text-neutral-300">·</span>
          <span className="font-mono lowercase text-neutral-500">
            /template/{category}/{id}
          </span>
        </span>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 leading-[1.08]">
          {categoryName} Template #{id}
        </h1>

        <p className="mt-4 text-neutral-600 text-base sm:text-lg max-w-xl">
          Dedicated endpoint for {categoryName} Template #{id}. Share a
          screenshot or layout direction whenever you&apos;re ready to design
          this page.
        </p>

        {/* Quick Endpoint Switcher (1 to 10) */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 max-w-lg">
          {TEMPLATE_IDS.map((item) => {
            const isCurrent = item === id;
            return (
              <Link
                key={item}
                href={`/template/${category}/${item}`}
                className={`w-10 h-10 rounded-xl inline-flex items-center justify-center text-sm font-semibold tabular-nums transition-all ${
                  isCurrent
                    ? "bg-neutral-950 text-white shadow-sm"
                    : "bg-white text-neutral-700 border border-neutral-200/80 hover:border-neutral-400 hover:text-neutral-950"
                }`}
              >
                {item}
              </Link>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            href={`/template/${category}`}
            className="text-xs font-semibold text-neutral-600 hover:text-neutral-950 underline"
          >
            ← View all {categoryName} templates
          </Link>
          <span className="text-neutral-300">·</span>
          <Link
            href="/templates"
            className="text-xs font-semibold text-neutral-600 hover:text-neutral-950 underline"
          >
            Templates Directory →
          </Link>
        </div>
      </main>

      <FramerBadge />
    </div>
  );
}
