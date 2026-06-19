"use client";

import * as React from "react";
import { useFormStatus } from "react-dom";
import { Loader2, Mail, MapPin, Send } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { toast } from "sonner";

import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContact, type ContactResult } from "@/lib/actions/contact";
import type { Profile } from "@/lib/types";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="brand" size="lg" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Sending…
        </>
      ) : (
        <>
          <Send className="h-4 w-4" />
          Send message
        </>
      )}
    </Button>
  );
}

export function Contact({ profile }: { profile: Profile }) {
  const formRef = React.useRef<HTMLFormElement>(null);

  async function action(formData: FormData) {
    const result: ContactResult = await submitContact(null, formData);
    if (result.ok) {
      toast.success("Message sent — thank you!", {
        description: "I'll get back to you as soon as I can.",
      });
      formRef.current?.reset();
    } else {
      toast.error(result.error ?? "Something went wrong.");
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          description="Have a role, a project, or just want to say hi? Drop me a message — I read every one."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Details */}
          <div className="space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Mail className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-wide text-muted-foreground">
                  Email
                </span>
                <span className="block break-words font-medium text-foreground">
                  {profile.email}
                </span>
              </span>
            </a>

            <a
              href={profile.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <SiGithub className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-wide text-muted-foreground">
                  GitHub
                </span>
                <span className="block break-words font-medium text-foreground">
                  github.com/Savita-Shepur
                </span>
              </span>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MapPin className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-wide text-muted-foreground">
                  Location
                </span>
                <span className="block break-words font-medium text-foreground">
                  {profile.location}
                </span>
              </span>
            </div>
          </div>

          {/* Form */}
          <Card className="p-6 sm:p-8">
            <form ref={formRef} action={action} className="space-y-5">
              {/* Honeypot — visually hidden, ignored by humans */}
              <div className="absolute left-[-9999px]" aria-hidden>
                <label htmlFor="company">Company</label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    required
                    minLength={2}
                    maxLength={80}
                    autoComplete="name"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    autoComplete="email"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={5}
                  placeholder="Tell me a little about what you have in mind…"
                />
              </div>
              <SubmitButton />
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
