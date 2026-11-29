"use client";

import { useState, type FormEvent } from "react";
import PageHeader from "@/components/PageHeader";

type Status = { state: "idle" | "loading" | "ok" | "error"; message: string };

const inputStyle = "mt-1 w-full rounded-xl border border-ink/20 bg-white px-4 py-3 focus:border-teal focus:outline-none";

export default function ContactPage() {
  const [status, setStatus] = useState<Status>({ state: "idle", message: "" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus({ state: "loading", message: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error);

      setStatus({ state: "ok", message: "Message sent. We'll reply within 1 working day." });
      form.reset();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not send. Try again.";
      setStatus({ state: "error", message });
    }
  }

  return (
    <>
      <PageHeader title="Contact us" subtitle="Questions about a sofa or an order? Write to us." />
      <div className="wrap grid gap-10 py-12 md:grid-cols-5">
        <div className="space-y-2 md:col-span-2">
          <p className="font-bold">Showroom</p>
          <p>12 Linking Road, Mumbai</p>
          <p>hello@nestwood.example</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 md:col-span-3">
          <label className="block">Name<input name="name" required className={inputStyle} /></label>
          <label className="block">Email<input name="email" type="email" required className={inputStyle} /></label>
          <label className="block">Message<textarea name="message" rows={5} required className={inputStyle} /></label>
          <button disabled={status.state === "loading"} className="btn-primary disabled:opacity-50">
            {status.state === "loading" ? "Sending…" : "Send message"}
          </button>
          {status.message && (
            <p role="status" className={status.state === "ok" ? "text-green-700" : "text-red-600"}>{status.message}</p>
          )}
        </form>
      </div>
    </>
  );
}
