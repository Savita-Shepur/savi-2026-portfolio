import { CrudManager } from "@/components/admin/crud-manager";

export default function AdminProjectsPage() {
  return (
    <CrudManager
      table="projects"
      singularLabel="Project"
      title="Projects"
      description="Case studies with a problem, solution, and outcome."
      orderBy="order_index"
      newDefaults={{ featured: false, order_index: 0, category: "Full Stack" }}
      listColumns={[
        { name: "title", label: "Title" },
        { name: "category", label: "Category" },
        { name: "featured", label: "Featured" },
        { name: "order_index", label: "Order" },
      ]}
      fields={[
        { name: "title", label: "Title", type: "text", required: true },
        {
          name: "slug",
          label: "Slug",
          type: "text",
          required: true,
          help: "URL-friendly id, e.g. dignitary-dashboard",
        },
        { name: "tagline", label: "Tagline", type: "text", fullWidth: true },
        { name: "category", label: "Category", type: "text", required: true },
        { name: "problem", label: "Problem", type: "textarea" },
        { name: "solution", label: "Solution", type: "textarea" },
        { name: "outcome", label: "Outcome", type: "textarea" },
        {
          name: "highlights",
          label: "Highlights",
          type: "lines",
          help: "One highlight per line",
        },
        {
          name: "technologies",
          label: "Technologies",
          type: "tags",
          help: "Comma-separated",
        },
        { name: "demo_url", label: "Live demo URL", type: "text" },
        { name: "github_url", label: "GitHub URL", type: "text" },
        { name: "image_url", label: "Image URL", type: "text" },
        { name: "featured", label: "Featured", type: "checkbox" },
        { name: "order_index", label: "Order", type: "number" },
      ]}
    />
  );
}
