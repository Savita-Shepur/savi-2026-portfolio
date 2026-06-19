import { CrudManager } from "@/components/admin/crud-manager";

export default function AdminExperiencePage() {
  return (
    <CrudManager
      table="experience"
      singularLabel="Role"
      title="Experience"
      description="Your roles, achievements, and the tech behind them."
      orderBy="order_index"
      newDefaults={{ is_current: false, order_index: 0 }}
      listColumns={[
        { name: "position", label: "Position" },
        { name: "company", label: "Company" },
        { name: "is_current", label: "Current" },
        { name: "order_index", label: "Order" },
      ]}
      fields={[
        { name: "position", label: "Position", type: "text", required: true },
        { name: "company", label: "Company", type: "text", required: true },
        { name: "company_url", label: "Company URL", type: "text" },
        { name: "location", label: "Location", type: "text" },
        {
          name: "start_date",
          label: "Start date",
          type: "date",
          required: true,
        },
        {
          name: "end_date",
          label: "End date",
          type: "date",
          help: "Leave empty if current",
        },
        { name: "is_current", label: "Current role", type: "checkbox" },
        {
          name: "description",
          label: "Achievements",
          type: "lines",
          help: "One bullet per line",
        },
        {
          name: "technologies",
          label: "Technologies",
          type: "tags",
          help: "Comma-separated",
        },
        { name: "order_index", label: "Order", type: "number" },
      ]}
    />
  );
}
