import { CrudManager } from "@/components/admin/crud-manager";

export default function AdminCertificationsPage() {
  return (
    <CrudManager
      table="certifications"
      singularLabel="Certification"
      title="Certifications"
      description="Courses and certifications you've earned."
      orderBy="order_index"
      newDefaults={{ ongoing: false, order_index: 0 }}
      listColumns={[
        { name: "title", label: "Title" },
        { name: "issuer", label: "Issuer" },
        { name: "ongoing", label: "Ongoing" },
        { name: "order_index", label: "Order" },
      ]}
      fields={[
        { name: "title", label: "Title", type: "text", required: true },
        { name: "issuer", label: "Issuer", type: "text", required: true },
        {
          name: "image_url",
          label: "Certificate image / file",
          type: "image",
          fullWidth: true,
          help: "Upload a JPG/PNG/WebP or PDF — or paste a URL.",
        },
        {
          name: "credential_url",
          label: "Credential link (optional)",
          type: "text",
          help: "Link to verify the credential online (Credly, etc.).",
        },
        { name: "ongoing", label: "Ongoing", type: "checkbox" },
        { name: "order_index", label: "Order", type: "number" },
      ]}
    />
  );
}
