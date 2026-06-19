"use client";

import * as React from "react";
import { Loader2, Save } from "lucide-react";
import { toast } from "sonner";

import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type ProfileRow = Record<string, unknown> & { id?: string };

const FIELDS: {
  name: string;
  label: string;
  type: "text" | "textarea";
  full?: boolean;
}[] = [
  { name: "full_name", label: "Full name", type: "text" },
  { name: "title", label: "Title / role", type: "text" },
  { name: "tagline", label: "Hero tagline", type: "textarea", full: true },
  { name: "bio", label: "Bio / about", type: "textarea", full: true },
  { name: "email", label: "Email", type: "text" },
  { name: "phone", label: "Phone", type: "text" },
  { name: "location", label: "Location", type: "text" },
  { name: "github_url", label: "GitHub URL", type: "text" },
  { name: "linkedin_url", label: "LinkedIn URL", type: "text" },
  { name: "resume_url", label: "Résumé URL", type: "text" },
];

export function ProfileForm() {
  const supabase = React.useMemo(() => createClient(), []);
  const [row, setRow] = React.useState<ProfileRow | null>(null);
  const [form, setForm] = React.useState<Record<string, string>>({});
  const [available, setAvailable] = React.useState(true);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .limit(1)
        .maybeSingle();
      if (data) {
        setRow(data as ProfileRow);
        const f: Record<string, string> = {};
        for (const field of FIELDS)
          f[field.name] = (data as ProfileRow)[field.name]
            ? String((data as ProfileRow)[field.name])
            : "";
        setForm(f);
        setAvailable(Boolean((data as ProfileRow).available_for_work));
      }
      setLoading(false);
    })();
  }, [supabase]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const payload: Record<string, unknown> = { available_for_work: available };
    for (const f of FIELDS) payload[f.name] = form[f.name] || null;

    const res = row?.id
      ? await supabase.from("profiles").update(payload).eq("id", row.id)
      : await supabase.from("profiles").insert(payload);

    setSaving(false);
    if (res.error) {
      toast.error(res.error.message);
      return;
    }
    toast.success("Profile saved");
  }

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" /> Loading…
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold tracking-tight">Profile</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Your headline details, shown across the site.
      </p>

      <Card className="mt-6 p-6 sm:p-8">
        <form onSubmit={save} className="grid gap-5 sm:grid-cols-2">
          {FIELDS.map((f) => (
            <div
              key={f.name}
              className={cn("space-y-2", (f.full || f.type === "textarea") && "sm:col-span-2")}
            >
              <Label htmlFor={f.name}>{f.label}</Label>
              {f.type === "textarea" ? (
                <Textarea
                  id={f.name}
                  rows={f.name === "bio" ? 5 : 3}
                  value={form[f.name] ?? ""}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, [f.name]: e.target.value }))
                  }
                />
              ) : (
                <Input
                  id={f.name}
                  value={form[f.name] ?? ""}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, [f.name]: e.target.value }))
                  }
                />
              )}
            </div>
          ))}

          <label className="flex cursor-pointer items-center gap-2.5 sm:col-span-2">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border accent-[hsl(var(--primary))]"
              checked={available}
              onChange={(e) => setAvailable(e.target.checked)}
            />
            <span className="text-sm font-medium">Available for work</span>
          </label>

          <div className="sm:col-span-2">
            <Button type="submit" variant="brand" disabled={saving}>
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              Save profile
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
