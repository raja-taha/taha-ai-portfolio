"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      company: String(data.get("company") || ""),
      projectType: String(data.get("projectType") || ""),
      budget: String(data.get("budget") || ""),
      details: String(data.get("details") || ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Failed to send message");
      }
      setStatus("success");
      setMessage("Message received. I'll get back to you soon.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please email me directly.",
      );
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" htmlFor="name" required>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            className={inputClass}
            placeholder="Your name"
          />
        </Field>
        <Field label="Email" htmlFor="email" required>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            placeholder="you@company.com"
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Company / Organization" htmlFor="company">
          <input
            id="company"
            name="company"
            className={inputClass}
            placeholder="Optional"
          />
        </Field>
        <Field label="Project type" htmlFor="projectType">
          <select id="projectType" name="projectType" className={inputClass}>
            <option value="">Select…</option>
            <option value="ai">AI / LLM product</option>
            <option value="automation">Business automation</option>
            <option value="fullstack">Full-stack application</option>
            <option value="fde">Forward deployed engagement</option>
            <option value="role">Full-time role inquiry</option>
            <option value="other">Other</option>
          </select>
        </Field>
      </div>

      <Field label="Timeline / budget context" htmlFor="budget">
        <input
          id="budget"
          name="budget"
          className={inputClass}
          placeholder="Optional — helps me prioritize"
        />
      </Field>

      <Field label="Project details" htmlFor="details" required>
        <textarea
          id="details"
          name="details"
          required
          rows={6}
          className={cn(inputClass, "resize-y")}
          placeholder="What problem are you solving? Current stack? Constraints?"
        />
      </Field>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" disabled={status === "loading"} magnetic>
          {status === "loading" ? "Sending…" : "Send message"}
        </Button>
        {message ? (
          <p
            role="status"
            className={cn(
              "text-sm",
              status === "success" && "text-accent",
              status === "error" && "text-danger",
            )}
          >
            {message}
          </p>
        ) : (
          <p className="text-xs text-text-dim">
            Or email{" "}
            <a
              href="mailto:rajataha062@gmail.com"
              className="text-text-muted underline-offset-2 hover:text-accent hover:underline"
            >
              rajataha062@gmail.com
            </a>
          </p>
        )}
      </div>
    </form>
  );
}

const inputClass =
  "focus-ring w-full rounded-md border border-border bg-bg px-3.5 py-2.5 text-sm text-text placeholder:text-text-dim transition hover:border-border-strong";

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block" htmlFor={htmlFor}>
      <span className="mb-2 block text-sm text-text-muted">
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </span>
      {children}
    </label>
  );
}
