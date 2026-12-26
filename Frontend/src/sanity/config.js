const projectId = import.meta.env.VITE_SANITY_PROJECT_ID;

export const sanityConfigured = Boolean(projectId && projectId !== "your_project_id");
export const sanityConfig = {
  projectId: projectId || "placeholder",
  dataset: import.meta.env.VITE_SANITY_DATASET || "production",
};
