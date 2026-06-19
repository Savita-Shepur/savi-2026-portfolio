"use client";

import * as React from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { createClient } from "@/lib/supabase/client";
import { uploadImage } from "@/lib/actions/upload";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "checkbox"
  | "date"
  | "lines"
  | "tags"
  | "image";

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  help?: string;
  fullWidth?: boolean;
}

export interface CrudManagerProps {
  table: string;
  singularLabel: string;
  title: string;
  description: string;
  fields: FieldConfig[];
  listColumns: { name: string; label: string }[];
  orderBy?: string;
  newDefaults?: Record<string, unknown>;
}

type Row = Record<string, unknown> & { id: string };
type FormState = Record<string, string | boolean>;

function toFormState(fields: FieldConfig[], row?: Row): FormState {
  const state: FormState = {};
  for (const f of fields) {
    const v = row?.[f.name];
    if (f.type === "checkbox") {
      state[f.name] = Boolean(v);
    } else if (f.type === "tags") {
      state[f.name] = Array.isArray(v) ? (v as string[]).join(", ") : "";
    } else if (f.type === "lines") {
      state[f.name] = Array.isArray(v) ? (v as string[]).join("\n") : "";
    } else {
      state[f.name] = v === null || v === undefined ? "" : String(v);
    }
  }
  return state;
}

function toPayload(fields: FieldConfig[], state: FormState) {
  const payload: Record<string, unknown> = {};
  for (const f of fields) {
    const raw = state[f.name];
    switch (f.type) {
      case "checkbox":
        payload[f.name] = Boolean(raw);
        break;
      case "number":
        payload[f.name] = raw === "" ? null : Number(raw);
        break;
      case "tags":
        payload[f.name] = String(raw)
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
        break;
      case "lines":
        payload[f.name] = String(raw)
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
        break;
      default:
        payload[f.name] = raw === "" ? null : raw;
    }
  }
  return payload;
}

function formatCell(value: unknown): string {
  if (value === null || value === undefined) return "—";
  if (Array.isArray(value)) return value.join(", ");
  if (typeof value === "boolean") return value ? "Yes" : "No";
  const s = String(value);
  return s.length > 60 ? `${s.slice(0, 60)}…` : s;
}

export function CrudManager({
  table,
  singularLabel,
  title,
  description,
  fields,
  listColumns,
  orderBy = "order_index",
  newDefaults = {},
}: CrudManagerProps) {
  const supabase = React.useMemo(() => createClient(), []);
  const [rows, setRows] = React.useState<Row[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [open, setOpen] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [editing, setEditing] = React.useState<Row | null>(null);
  const [form, setForm] = React.useState<FormState>({});
  const [uploadingField, setUploadingField] = React.useState<string | null>(null);

  async function handleUpload(fieldName: string, file: File) {
    setUploadingField(fieldName);
    const fd = new FormData();
    fd.append("file", file);
    const res = await uploadImage(fd);
    setUploadingField(null);
    if (res.url) {
      setForm((s) => ({ ...s, [fieldName]: res.url as string }));
      toast.success("Uploaded");
    } else {
      toast.error(res.error ?? "Upload failed");
    }
  }

  const load = React.useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from(table)
      .select("*")
      .order(orderBy, { ascending: true });
    if (error) toast.error(`Failed to load: ${error.message}`);
    setRows((data as Row[]) ?? []);
    setLoading(false);
  }, [supabase, table, orderBy]);

  React.useEffect(() => {
    load();
  }, [load]);

  function openNew() {
    setEditing(null);
    setForm(toFormState(fields, { id: "", ...newDefaults } as Row));
    setOpen(true);
  }

  function openEdit(row: Row) {
    setEditing(row);
    setForm(toFormState(fields, row));
    setOpen(true);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const payload = toPayload(fields, form);
    const res = editing
      ? await supabase.from(table).update(payload).eq("id", editing.id)
      : await supabase.from(table).insert(payload);
    setSaving(false);
    if (res.error) {
      toast.error(res.error.message);
      return;
    }
    toast.success(editing ? `${singularLabel} updated` : `${singularLabel} added`);
    setOpen(false);
    load();
  }

  async function remove(row: Row) {
    if (!window.confirm(`Delete this ${singularLabel.toLowerCase()}? This cannot be undone.`))
      return;
    const { error } = await supabase.from(table).delete().eq("id", row.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(`${singularLabel} deleted`);
    load();
  }

  return (
    <div>
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-display text-xl font-bold tracking-tight sm:text-2xl">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
        <Button variant="brand" onClick={openNew} className="w-full sm:w-auto">
          <Plus className="h-4 w-4" />
          Add {singularLabel.toLowerCase()}
        </Button>
      </div>

      <Card className="mt-6 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center gap-2 p-12 text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading…
          </div>
        ) : rows.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">
            No {singularLabel.toLowerCase()}s yet. Add your first one.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  {listColumns.map((c) => (
                    <th key={c.name} className="px-4 py-3 font-medium">
                      {c.label}
                    </th>
                  ))}
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-border/60 last:border-0 hover:bg-secondary/40"
                  >
                    {listColumns.map((c) => (
                      <td key={c.name} className="px-4 py-3 align-top">
                        {formatCell(row[c.name])}
                      </td>
                    ))}
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label="Edit"
                          onClick={() => openEdit(row)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label="Delete"
                          className="text-destructive hover:text-destructive"
                          onClick={() => remove(row)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[88dvh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editing ? `Edit ${singularLabel.toLowerCase()}` : `Add ${singularLabel.toLowerCase()}`}
            </DialogTitle>
            <DialogDescription>
              {editing
                ? "Update the details and save."
                : `Create a new ${singularLabel.toLowerCase()}.`}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
            {fields.map((f) => (
              <div
                key={f.name}
                className={cn(
                  "space-y-2",
                  (f.fullWidth || f.type === "textarea" || f.type === "lines") &&
                    "sm:col-span-2",
                )}
              >
                {f.type === "checkbox" ? (
                  <label className="flex cursor-pointer items-center gap-2.5">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-border accent-[hsl(var(--primary))]"
                      checked={Boolean(form[f.name])}
                      onChange={(e) =>
                        setForm((s) => ({ ...s, [f.name]: e.target.checked }))
                      }
                    />
                    <span className="text-sm font-medium">{f.label}</span>
                  </label>
                ) : f.type === "image" ? (
                  <>
                    <Label htmlFor={f.name}>{f.label}</Label>
                    {form[f.name] ? (
                      /\.(png|jpe?g|webp|gif|avif)$/i.test(
                        String(form[f.name]),
                      ) ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={String(form[f.name])}
                          alt="preview"
                          className="h-28 w-auto rounded-lg border border-border object-cover"
                        />
                      ) : (
                        <a
                          href={String(form[f.name])}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-primary underline"
                        >
                          View uploaded file
                        </a>
                      )
                    ) : null}
                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleUpload(f.name, file);
                      }}
                      className="block w-full text-sm text-muted-foreground file:mr-3 file:rounded-lg file:border-0 file:bg-secondary file:px-3 file:py-2 file:text-sm file:font-medium"
                    />
                    {uploadingField === f.name ? (
                      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Loader2 className="h-3 w-3 animate-spin" /> Uploading…
                      </p>
                    ) : null}
                    <Input
                      id={f.name}
                      placeholder="…or paste an image / file URL"
                      value={String(form[f.name] ?? "")}
                      onChange={(e) =>
                        setForm((s) => ({ ...s, [f.name]: e.target.value }))
                      }
                    />
                    {f.help ? (
                      <p className="text-xs text-muted-foreground">{f.help}</p>
                    ) : null}
                  </>
                ) : (
                  <>
                    <Label htmlFor={f.name}>
                      {f.label}
                      {f.required ? (
                        <span className="text-destructive"> *</span>
                      ) : null}
                    </Label>
                    {f.type === "textarea" || f.type === "lines" ? (
                      <Textarea
                        id={f.name}
                        required={f.required}
                        placeholder={f.placeholder}
                        value={String(form[f.name] ?? "")}
                        onChange={(e) =>
                          setForm((s) => ({ ...s, [f.name]: e.target.value }))
                        }
                      />
                    ) : (
                      <Input
                        id={f.name}
                        type={
                          f.type === "number"
                            ? "number"
                            : f.type === "date"
                              ? "date"
                              : "text"
                        }
                        required={f.required}
                        placeholder={f.placeholder}
                        value={String(form[f.name] ?? "")}
                        onChange={(e) =>
                          setForm((s) => ({ ...s, [f.name]: e.target.value }))
                        }
                      />
                    )}
                    {f.help ? (
                      <p className="text-xs text-muted-foreground">{f.help}</p>
                    ) : null}
                  </>
                )}
              </div>
            ))}

            <DialogFooter className="sm:col-span-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="brand" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {editing ? "Save changes" : `Add ${singularLabel.toLowerCase()}`}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
