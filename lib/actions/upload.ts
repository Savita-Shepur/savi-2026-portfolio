"use server";

import { createSupabaseServer } from "@/lib/supabase/server";
import { createSupabaseAdmin } from "@/lib/supabase/admin";

export type UploadResult = { url?: string; error?: string };

/**
 * Upload an image to the public "certificates" storage bucket and return its
 * public URL. Auth-gated: only the signed-in admin may upload. The actual
 * write uses the service-role client (server-only), so no storage RLS needed.
 */
export async function uploadImage(formData: FormData): Promise<UploadResult> {
  // Only the logged-in admin can upload.
  const supabase = await createSupabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!user || !adminEmail || user.email?.trim().toLowerCase() !== adminEmail) {
    return { error: "Not authorized." };
  }

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "No file selected." };
  if (file.size > 10 * 1024 * 1024) return { error: "File must be under 10MB." };
  if (!/^(image\/(png|jpe?g|webp|gif|avif)|application\/pdf)$/.test(file.type))
    return { error: "Use an image (PNG/JPG/WebP) or a PDF." };

  const admin = createSupabaseAdmin();
  if (!admin) return { error: "Storage is not configured." };

  const ext =
    file.type === "application/pdf"
      ? "pdf"
      : file.type === "image/png"
        ? "png"
        : file.type === "image/webp"
          ? "webp"
          : "jpg";
  const unique = crypto.randomUUID().slice(0, 8);
  const path = `certs/${user.id.slice(0, 8)}-${unique}.${ext}`;

  const bytes = new Uint8Array(await file.arrayBuffer());
  const { error } = await admin.storage
    .from("certificates")
    .upload(path, bytes, { contentType: file.type, upsert: true });
  if (error) return { error: error.message };

  const { data } = admin.storage.from("certificates").getPublicUrl(path);
  return { url: data.publicUrl };
}
