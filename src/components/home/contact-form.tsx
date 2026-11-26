"use client";

import { useState, type FormEvent } from "react";
import { Check, AlertCircle, Send, Sparkles, Loader2, Mail } from "lucide-react";
import { profile } from "@/lib/data";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const accessKey =
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
      ""; // Set in .env.local

    // If an access key is provided, submit automatically via Web3Forms API
    if (accessKey && accessKey !== "YOUR_WEB3FORMS_ACCESS_KEY_HERE") {
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: formData.name.trim(),
            email: formData.email.trim(),
            subject: formData.subject.trim()
              ? `[Portfolio] ${formData.subject.trim()}`
              : `New message from ${formData.name.trim()}`,
            message: formData.message.trim(),
            from_name: formData.name.trim(),
            replyto: formData.email.trim(),
          }),
        });

        const data = await response.json();

        if (data.success) {
          setStatus("success");
          return;
        } else {
          throw new Error(data.message || "Failed to send message via email service.");
        }
      } catch (err) {
        console.error("Form submission error:", err);
        setErrorMessage(
          err instanceof Error
            ? err.message
            : "Could not deliver email automatically. Please use direct email below.",
        );
        setStatus("error");
        return;
      }
    }

    // Fallback: If no Web3Forms access key is configured yet, launch mailto client
    const subjectText = formData.subject.trim()
      ? `[Portfolio Contact] ${formData.subject.trim()}`
      : `Portfolio Inquiry from ${formData.name.trim()}`;

    const bodyText = `Hi Krishna,

My name is ${formData.name.trim()}.
Email: ${formData.email.trim()}

${formData.message.trim()}

Best regards,
${formData.name.trim()}`;

    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      subjectText,
    )}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoUrl;

    setTimeout(() => {
      setStatus("success");
    }, 400);
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", subject: "", message: "" });
    setStatus("idle");
    setErrorMessage("");
  };

  return (
    <div className="rounded-3xl border border-line-strong bg-surface/50 p-6 sm:p-8 backdrop-blur-sm shadow-xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="font-display text-2xl font-extrabold tracking-tight">
            Send a message
          </h3>
          <p className="mt-1 font-mono text-xs text-muted">
            Delivered directly to my inbox ({profile.email}).
          </p>
        </div>
        <span className="grid size-10 place-items-center rounded-2xl border border-line-strong bg-bg text-accent">
          <Sparkles className="size-4" />
        </span>
      </div>

      {status === "success" ? (
        <div className="rounded-2xl border border-accent/40 bg-accent/5 p-6 text-center animate-fade-in">
          <div className="mx-auto mb-3 grid size-12 place-items-center rounded-full bg-accent/20 text-accent">
            <Check className="size-6" />
          </div>
          <h4 className="font-display text-xl font-bold">Message Sent!</h4>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Thank you, <strong className="text-fg">{formData.name || "there"}</strong>! Your message has been sent to{" "}
            <span className="font-semibold text-fg">{profile.email}</span>. I will reply to you as soon as possible.
          </p>

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 font-mono text-xs uppercase tracking-wider font-bold text-bg transition-all hover:bg-[#c4b2ff]"
            >
              Send another message
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {status === "error" && (
            <div className="flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs text-rose-300">
              <AlertCircle className="size-4 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Email Delivery Issue</p>
                <p className="mt-0.5 text-rose-300/80">{errorMessage}</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-2 inline-flex items-center gap-1 font-bold underline hover:text-white"
                >
                  <Mail className="size-3" /> Click here to email directly
                </a>
              </div>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-muted"
              >
                Your Name <span className="text-accent">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                disabled={status === "loading"}
                placeholder="Krishna Saha"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full rounded-2xl border border-line-strong bg-bg/80 px-4 py-3 text-sm text-fg placeholder:text-muted/50 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent disabled:opacity-50"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-muted"
              >
                Your Email <span className="text-accent">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                disabled={status === "loading"}
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full rounded-2xl border border-line-strong bg-bg/80 px-4 py-3 text-sm text-fg placeholder:text-muted/50 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent disabled:opacity-50"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-muted"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              disabled={status === "loading"}
              placeholder="Full-Stack Project / Hiring Inquiry..."
              value={formData.subject}
              onChange={(e) =>
                setFormData({ ...formData, subject: e.target.value })
              }
              className="w-full rounded-2xl border border-line-strong bg-bg/80 px-4 py-3 text-sm text-fg placeholder:text-muted/50 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent disabled:opacity-50"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-muted"
            >
              Message <span className="text-accent">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              disabled={status === "loading"}
              placeholder="Hi Krishna, I'd like to discuss a project..."
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full resize-none rounded-2xl border border-line-strong bg-bg/80 px-4 py-3 text-sm text-fg placeholder:text-muted/50 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent disabled:opacity-50"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-accent py-3.5 font-display text-sm font-bold uppercase tracking-wider text-bg transition-all hover:bg-[#c4b2ff] disabled:opacity-50 cursor-pointer"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                <span>Sending email to mailbox...</span>
              </>
            ) : (
              <>
                <span>Send Message</span>
                <Send className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
