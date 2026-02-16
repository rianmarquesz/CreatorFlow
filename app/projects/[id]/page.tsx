import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ScriptDisplay from "@/components/ScriptDisplay";
import type { ProjectResponse } from "@/types/project";

interface PageProps {
  params: Promise<{ id: string }>;
}

async function getProject(id: string): Promise<ProjectResponse | null> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      console.error("Error fetching project:", error);
      return null;
    }

    return data as ProjectResponse;
  } catch (error) {
    console.error("Error in getProject:", error);
    return null;
  }
}

export default async function ProjectPage({ params }: PageProps) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <ScriptDisplay project={project} />
      </div>
    </div>
  );
}
