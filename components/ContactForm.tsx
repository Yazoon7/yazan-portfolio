"use client";

import { useState, type FormEvent } from "react";

/**
 * Contact form that submits to a configurable endpoint via fetch.
 *
 * Configuration:
 *   Set NEXT_PUBLIC_FORMSPREE_ENDPOINT in .env.local
 *   e.g. https://formspree.io/f/YOUR_FORM_ID
 *
 * If the endpoint is missing (local dev before setup), the form renders
 * a clear "not configured" message instead of breaking or pretending to send.
 *
 * Includes a hidden honeypot field for basic spam protection.
 */

const ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "";
const CONTACT_EMAIL = "Yazankastali@gmail.com";

type Fields = {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
};

const EMPTY: Fields = {
  firstName: "",
  lastName: "",
  email: "",
  subject: "",
  message: "",
};

type Status = "idle" | "sending" | "success" | "error";

const inputBase =
  "w-full rounded-xl border border-black/[0.10] bg-white px-4 py-3 text-[15px] text-[#0B1115] placeholder-[#9CA3AF] outline-none transition-[border-color,box-shadow] duration-200 focus:border-[#023C40] focus:shadow-[0_0_0_3px_rgba(2,60,64,0.10)] focus:ring-0 disabled:cursor-not-allowed disabled:opacity-60";

const labelBase = "mb-1.5 block text-[13px] font-medium text-[#374151]";

function CardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-black/[0.07] bg-[#F7F9F8] p-7 shadow-[0_1px_3px_rgba(2,60,64,0.04),0_16px_40px_-24px_rgba(2,60,64,0.16)] md:p-8">
      {children}
    </div>
  );
}

function MailtoFallback() {
  return (
    <p className="mt-3 text-center text-[12px] leading-relaxed text-[#9CA3AF]">
      Or reach me directly:{" "}
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="text-[#023C40] underline decoration-[#023C40]/30 underline-offset-2 transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#023C40]"
      >
        {CONTACT_EMAIL}
      </a>
    </p>
  );
}

// Shown in development when NEXT_PUBLIC_FORMSPREE_ENDPOINT is not set
function NotConfigured() {
  return (
    <CardShell>
      <div className="flex flex-col items-center gap-3 py-10 text-center">
        {/* Wrench icon */}
        <svg
          aria-hidden="true"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#023C40]/40"
        >
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
        <p className="text-sm font-medium text-[#374151]">
          Contact form not configured
        </p>
        <p className="max-w-xs text-xs leading-relaxed text-[#6B7280]">
          Add{" "}
          <code className="rounded bg-black/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-[#023C40]">
            NEXT_PUBLIC_FORMSPREE_ENDPOINT
          </code>{" "}
          to{" "}
          <code className="rounded bg-black/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-[#023C40]">
            .env.local
          </code>{" "}
          to enable form submissions.
        </p>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-2 inline-flex items-center gap-1.5 text-sm text-[#023C40] underline decoration-[#023C40]/30 underline-offset-2 transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#023C40]"
        >
          Email directly instead
        </a>
      </div>
    </CardShell>
  );
}

// Shown after a successful submission
function SuccessBanner({ onReset }: { onReset: () => void }) {
  return (
    <CardShell>
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        {/* Checkmark ring */}
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#58BC82]/15">
          <svg
            aria-hidden="true"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#58BC82"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div>
          <p className="text-base font-semibold text-[#0B1115]">
            Message sent
          </p>
          <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-[#6B7280]">
            Thanks for reaching out — I&apos;ll get back to you as soon as I
            can.
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="text-xs text-[#023C40] underline decoration-[#023C40]/30 underline-offset-2 transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#023C40]"
        >
          Send another message
        </button>
      </div>
    </CardShell>
  );
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export default function ContactForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [emailError, setEmailError] = useState("");

  if (!ENDPOINT) return <NotConfigured />;
  if (status === "success") return <SuccessBanner onReset={() => setStatus("idle")} />;

  function set(key: keyof Fields) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFields((f) => ({ ...f, [key]: e.target.value }));
      if (key === "email") setEmailError("");
    };
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (honeypot) return; // silently discard bot submissions

    if (!isValidEmail(fields.email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    const { firstName, lastName, email, subject, message } = fields;

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          firstName,
          lastName,
          name: `${firstName} ${lastName}`.trim(),
          email,
          subject: subject || "Portfolio enquiry",
          message,
        }),
      });

      if (res.ok) {
        setStatus("success");
        setFields(EMPTY);
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMessage(
          (data as { error?: string }).error ??
            "Something went wrong. Please try again."
        );
        setStatus("error");
      }
    } catch {
      setErrorMessage(
        "Network error — please check your connection and try again."
      );
      setStatus("error");
    }
  }

  const isSending = status === "sending";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Contact form"
      className="rounded-2xl border border-black/[0.07] bg-[#F7F9F8] p-7 shadow-[0_1px_3px_rgba(2,60,64,0.04),0_16px_40px_-24px_rgba(2,60,64,0.16)] md:p-8"
    >
      {/* Honeypot — hidden from real users, visible to bots */}
      <div
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", top: "-9999px" }}
      >
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* Row 1 — First name + Last name */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-first" className={labelBase}>
            First name
          </label>
          <input
            id="contact-first"
            type="text"
            required
            autoComplete="given-name"
            value={fields.firstName}
            onChange={set("firstName")}
            disabled={isSending}
            className={inputBase}
          />
        </div>
        <div>
          <label htmlFor="contact-last" className={labelBase}>
            Last name
          </label>
          <input
            id="contact-last"
            type="text"
            required
            autoComplete="family-name"
            value={fields.lastName}
            onChange={set("lastName")}
            disabled={isSending}
            className={inputBase}
          />
        </div>
      </div>

      {/* Row 2 — Email */}
      <div className="mt-4">
        <label htmlFor="contact-email" className={labelBase}>
          Email address
        </label>
        <input
          id="contact-email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          value={fields.email}
          onChange={set("email")}
          disabled={isSending}
          aria-describedby={emailError ? "contact-email-error" : undefined}
          aria-invalid={emailError ? "true" : undefined}
          className={`${inputBase}${emailError ? " border-red-400 focus:border-red-400 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.12)]" : ""}`}
        />
        {emailError && (
          <p
            id="contact-email-error"
            role="alert"
            className="mt-1.5 text-[12px] text-red-600"
          >
            {emailError}
          </p>
        )}
      </div>

      {/* Row 3 — Subject */}
      <div className="mt-4">
        <label htmlFor="contact-subject" className={labelBase}>
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          required
          placeholder="Internship enquiry / collaboration / other"
          value={fields.subject}
          onChange={set("subject")}
          disabled={isSending}
          className={inputBase}
        />
      </div>

      {/* Row 4 — Message */}
      <div className="mt-4">
        <label htmlFor="contact-message" className={labelBase}>
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          placeholder="Write your message here…"
          value={fields.message}
          onChange={set("message")}
          disabled={isSending}
          className={`${inputBase} resize-none leading-relaxed`}
        />
      </div>

      {/* Error state */}
      {status === "error" && (
        <p
          role="alert"
          className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs leading-relaxed text-red-700"
        >
          {errorMessage}
        </p>
      )}

      {/* Submit */}
      <div className="mt-6">
        <button
          type="submit"
          disabled={isSending}
          className="relative inline-flex w-full items-center justify-center rounded-xl bg-[#023C40] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#012b2e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023C40] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F9F8] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSending ? (
            <span className="flex items-center gap-2">
              {/* Spinner */}
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white"
              />
              Sending…
            </span>
          ) : (
            "Send Message"
          )}
        </button>

        <MailtoFallback />
      </div>
    </form>
  );
}
