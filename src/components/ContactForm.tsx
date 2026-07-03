"use client";

import { FormEvent, useState } from "react";

type FormStatus = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          details: data.get("details"),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setStatus("error");
        setErrorMessage(result.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-muted">
            Name
          </span>
          <input
            type="text"
            name="name"
            required
            disabled={status === "sending"}
            className="w-full border-b border-border bg-transparent py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-accent disabled:opacity-50"
            placeholder="Your name"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-muted">
            Email
          </span>
          <input
            type="email"
            name="email"
            required
            disabled={status === "sending"}
            className="w-full border-b border-border bg-transparent py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-accent disabled:opacity-50"
            placeholder="you@company.com"
          />
        </label>
      </div>

      <label className="block">
        <span className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-muted">
          Project Details
        </span>
        <textarea
          name="details"
          rows={4}
          required
          disabled={status === "sending"}
          className="w-full resize-none border-b border-border bg-transparent py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-accent disabled:opacity-50"
          placeholder="Dimensions, quantity, timeline, substrate preferences..."
        />
      </label>

      {status === "success" && (
        <p className="text-sm text-accent">
          Message sent. We&apos;ll get back to you within one business day.
        </p>
      )}

      {status === "error" && (
        <p className="text-sm text-red-400">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full bg-accent py-4 text-xs font-semibold uppercase tracking-[0.2em] text-background transition-colors hover:bg-accent-dim disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-12"
      >
        {status === "sending" ? "Sending..." : "Request Quote"}
      </button>
    </form>
  );
}