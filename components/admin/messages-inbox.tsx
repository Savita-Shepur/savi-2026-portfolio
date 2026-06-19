"use client";

import * as React from "react";
import { Check, Loader2, Mail, MailOpen, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ContactMessage } from "@/lib/types";

export function MessagesInbox() {
  const supabase = React.useMemo(() => createClient(), []);
  const [messages, setMessages] = React.useState<ContactMessage[]>([]);
  const [loading, setLoading] = React.useState(true);

  const load = React.useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    setMessages((data as ContactMessage[]) ?? []);
    setLoading(false);
  }, [supabase]);

  React.useEffect(() => {
    load();
  }, [load]);

  async function toggleRead(m: ContactMessage) {
    const { error } = await supabase
      .from("contact_messages")
      .update({ read: !m.read })
      .eq("id", m.id);
    if (error) return toast.error(error.message);
    load();
  }

  async function remove(m: ContactMessage) {
    if (!window.confirm("Delete this message?")) return;
    const { error } = await supabase
      .from("contact_messages")
      .delete()
      .eq("id", m.id);
    if (error) return toast.error(error.message);
    toast.success("Message deleted");
    load();
  }

  const unread = messages.filter((m) => !m.read).length;

  return (
    <div>
      <div className="flex items-center gap-3">
        <h1 className="font-display text-2xl font-bold tracking-tight">Messages</h1>
        {unread > 0 ? <Badge variant="coral">{unread} unread</Badge> : null}
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        Messages submitted through your contact form.
      </p>

      {loading ? (
        <div className="mt-6 flex items-center gap-2 text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading…
        </div>
      ) : messages.length === 0 ? (
        <Card className="mt-6 p-12 text-center text-sm text-muted-foreground">
          No messages yet.
        </Card>
      ) : (
        <div className="mt-6 space-y-3">
          {messages.map((m) => (
            <Card
              key={m.id}
              className="p-5"
              data-read={m.read}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    {m.read ? (
                      <MailOpen className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Mail className="h-4 w-4 text-primary" />
                    )}
                    <span className="font-medium text-foreground">{m.name}</span>
                    <a
                      href={`mailto:${m.email}`}
                      className="text-sm text-primary hover:underline"
                    >
                      {m.email}
                    </a>
                  </div>
                  <p className="mt-2 whitespace-pre-wrap text-sm text-muted-foreground">
                    {m.message}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {new Date(m.created_at).toLocaleString()}
                  </p>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={m.read ? "Mark unread" : "Mark read"}
                    onClick={() => toggleRead(m)}
                  >
                    <Check className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Delete message"
                    className="text-destructive hover:text-destructive"
                    onClick={() => remove(m)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
