import React from "react";
import { redirect } from "next/navigation";
import DeveloperTemplateOneShowcase from "@/components/templates/developers/DeveloperTemplateOneShowcase";
import DeveloperTemplateTwoShowcase from "@/components/templates/developers/DeveloperTemplateTwoShowcase";
import DeveloperTemplateThreeShowcase from "@/components/templates/developers/DeveloperTemplateThreeShowcase";
import DeveloperTemplateFourShowcase from "@/components/templates/developers/DeveloperTemplateFourShowcase";
import DeveloperTemplateFiveShowcase from "@/components/templates/developers/DeveloperTemplateFiveShowcase";

export function generateStaticParams() {
  return ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"].map((id) => ({ id }));
}

export default async function DevelopersItIdPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (id === "1") {
    return <DeveloperTemplateOneShowcase />;
  }
  if (id === "2") {
    return <DeveloperTemplateTwoShowcase />;
  }
  if (id === "3") {
    return <DeveloperTemplateThreeShowcase />;
  }
  if (id === "4") {
    return <DeveloperTemplateFourShowcase />;
  }
  if (id === "5") {
    return <DeveloperTemplateFiveShowcase />;
  }
  redirect(`/template/developers-it/${id}`);
}
