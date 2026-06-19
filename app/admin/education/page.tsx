import { CrudManager } from "@/components/admin/crud-manager";

export default function AdminEducationPage() {
  return (
    <CrudManager
      table="education"
      singularLabel="Education"
      title="Education"
      description="Degrees and qualifications."
      orderBy="order_index"
      newDefaults={{ order_index: 0 }}
      listColumns={[
        { name: "degree", label: "Degree" },
        { name: "institution", label: "Institution" },
        { name: "grade", label: "Grade" },
        { name: "order_index", label: "Order" },
      ]}
      fields={[
        { name: "degree", label: "Degree", type: "text", required: true },
        {
          name: "institution",
          label: "Institution",
          type: "text",
          required: true,
        },
        { name: "location", label: "Location", type: "text" },
        { name: "end_date", label: "End date", type: "date" },
        { name: "grade", label: "Grade", type: "text", help: "e.g. CGPA 7.64" },
        { name: "order_index", label: "Order", type: "number" },
      ]}
    />
  );
}
