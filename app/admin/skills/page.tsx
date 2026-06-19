import { CrudManager } from "@/components/admin/crud-manager";

export default function AdminSkillsPage() {
  return (
    <CrudManager
      table="skills"
      singularLabel="Skill"
      title="Skills"
      description="Group your skills by where they live in the stack."
      orderBy="order_index"
      newDefaults={{ category: "frontend", order_index: 0 }}
      listColumns={[
        { name: "name", label: "Name" },
        { name: "category", label: "Category" },
        { name: "order_index", label: "Order" },
      ]}
      fields={[
        { name: "name", label: "Name", type: "text", required: true },
        {
          name: "category",
          label: "Category",
          type: "text",
          required: true,
          help: "One of: frontend, backend, database, tools",
        },
        { name: "order_index", label: "Order", type: "number" },
      ]}
    />
  );
}
