"use client";

import { FormEvent, useState } from "react";
import Button from "@/ui/Button";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, message }),
      });

      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div id="contact">
      <h2 className="font-display text-display-lg-mobile uppercase mb-6">LET&apos;S_SYNC</h2>
      <p className="font-body text-body-lg mb-gutter">
        Drop your email and a quick note for collaboration or inquiries regarding my technical
        stack.
      </p>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <input
          className="bg-white border-4 border-black p-4 font-mono focus:outline-none focus:shadow-neo-primary transition-all"
          placeholder="youremail@gmail.com"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <textarea
          className="bg-white border-4 border-black p-4 font-mono focus:outline-none focus:shadow-neo-primary transition-all resize-none"
          placeholder="Reach out to me and let's connect"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "loading"}
          className="self-start"
        >
          {status === "loading" ? "SENDING..." : "CONNECT"}
        </Button>
      </form>
      {status === "success" && (
        <p className="font-mono text-label-mono text-secondary mt-4">MESSAGE_SENT // 200_OK</p>
      )}
      {status === "error" && (
        <p className="font-mono text-label-mono text-error mt-4">
          TRANSMISSION_FAILED // TRY_AGAIN
        </p>
      )}
    </div>
  );
}