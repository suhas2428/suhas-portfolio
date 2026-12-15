"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { siteConfig } from "@/config/portfolio";
import {
  validateContactPayload,
  type ContactFieldErrors,
  type ContactFormValues,
} from "@/lib/contactValidation";
import { SectionHeading } from "./SectionHeading";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "unconfigured"; message: string }
  | { status: "error"; message: string };

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export function Contact() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleFieldChange = (
    field: keyof ContactFormValues,
    value: string
  ) => {
    const next = { ...values, [field]: value };
    setValues(next);

    if (touched[field]) {
      const validation = validateContactPayload(next);
      setErrors((prev) => ({
        ...prev,
        [field]: validation.errors[field as keyof ContactFieldErrors],
      }));
    }
  };

  const handleFieldBlur = (field: keyof ContactFieldErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const validation = validateContactPayload(values);
    setErrors((prev) => ({
      ...prev,
      [field]: validation.errors[field],
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validation = validateContactPayload(values);
    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(validation.errors);

    if (!validation.valid) {
      return;
    }

    setSubmitState({ status: "submitting" });

    try {
      const endpoint = siteConfig.contactEndpoint;
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(validation.data),
      });

      let json: {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        errors?: ContactFieldErrors;
      } = {};

      try {
        json = await response.json();
      } catch {
        // Non-JSON response from third-party endpoint
      }

      if (response.ok) {
        setSubmitState({
          status: "success",
          message:
            json.message ||
            "Thank you! Your message has been sent and I will get back to you shortly.",
        });
        setValues(initialValues);
        setTouched({});
        setErrors({});
        return;
      }

      if (json.errors) {
        setErrors(json.errors);
      }

      if (response.status === 503 || json.configured === false) {
        setSubmitState({
          status: "unconfigured",
          message:
            json.message ||
            "Direct backend email delivery is not configured yet. Use the direct email option below to send your message immediately.",
        });
        return;
      }

      setSubmitState({
        status: "error",
        message:
          json.message ||
          "Unable to send your message right now. Please try again or email directly.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while sending your message. Please check your connection or use direct email below.",
      });
    }
  };

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    values.subject || "Project Inquiry"
  )}&body=${encodeURIComponent(
    `Hi Suhas,\n\nName: ${values.name}\nEmail: ${values.email}\n\n${values.message}`
  )}`;

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-96 w-[700px] -translate-x-1/2 rounded-full bg-blue-600/12 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Have a Project in Mind? Let's Build Something Amazing."
          description="I'm always open to exciting freelance opportunities, collaborations, and innovative ideas."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="glass-panel relative h-full overflow-hidden rounded-2xl p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-cyan-500/15 blur-3xl"
              />

              <h3 className="font-display text-xl font-bold text-white">
                Direct Contact
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Prefer reaching out directly? Connect via email or explore my
                work on GitHub and LinkedIn.
              </p>

              <div className="mt-8 space-y-4">
                {/* Email Card */}
                <div className="rounded-xl border border-white/10 bg-slate-950/65 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] text-slate-400 uppercase">
                          Email
                        </p>
                        <a
                          href={`mailto:${siteConfig.email}`}
                          className="block truncate text-sm font-medium text-white hover:text-cyan-300"
                        >
                          {siteConfig.email}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-blue-500/40 hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* GitHub */}
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-950/65 p-4 transition-colors hover:border-blue-500/40"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                    <GitHubIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] text-slate-400 uppercase">
                      GitHub
                    </p>
                    <p className="text-sm font-medium text-white">
                      {siteConfig.social.github.replace("https://", "")}
                    </p>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-950/65 p-4 transition-colors hover:border-cyan-500/40"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                    <LinkedInIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-slate-400 uppercase">
                      LinkedIn
                    </p>
                    <p className="truncate text-sm font-medium text-white">
                      linkedin.com/in/suhas-c-692791269
                    </p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-950/65 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] text-slate-400 uppercase">
                      Location
                    </p>
                    <p className="text-sm font-medium text-white">
                      {siteConfig.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Glowing Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="relative lg:col-span-7"
          >
            {/* Subtle glowing aura around contact card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rounded-[22px] bg-gradient-to-r from-blue-600/25 via-cyan-500/20 to-blue-600/25 opacity-75 blur-lg"
            />

            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel relative rounded-2xl border-blue-500/30 p-6 shadow-2xl shadow-blue-950/40 sm:p-8"
            >
              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(e) => handleFieldChange("website", e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={values.name}
                    onChange={(e) => handleFieldChange("name", e.target.value)}
                    onBlur={() => handleFieldBlur("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={`w-full rounded-xl border bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 ${
                      errors.name
                        ? "border-rose-500/70 focus:ring-rose-500/40"
                        : "border-white/15 focus:border-blue-500 focus:ring-blue-500/30"
                    }`}
                  />
                  {errors.name ? (
                    <p
                      id="name-error"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={values.email}
                    onChange={(e) => handleFieldChange("email", e.target.value)}
                    onBlur={() => handleFieldBlur("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={`w-full rounded-xl border bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 ${
                      errors.email
                        ? "border-rose-500/70 focus:ring-rose-500/40"
                        : "border-white/15 focus:border-blue-500 focus:ring-blue-500/30"
                    }`}
                  />
                  {errors.email ? (
                    <p
                      id="email-error"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Subject */}
              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Freelance web app, AI integration, or role opportunity"
                  value={values.subject}
                  onChange={(e) => handleFieldChange("subject", e.target.value)}
                  onBlur={() => handleFieldBlur("subject")}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  className={`w-full rounded-xl border bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 ${
                    errors.subject
                      ? "border-rose-500/70 focus:ring-rose-500/40"
                      : "border-white/15 focus:border-blue-500 focus:ring-blue-500/30"
                  }`}
                />
                {errors.subject ? (
                  <p
                    id="subject-error"
                    className="mt-1.5 text-xs text-rose-400"
                  >
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              {/* Message */}
              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about your project goals, timeline, or requirements..."
                  value={values.message}
                  onChange={(e) => handleFieldChange("message", e.target.value)}
                  onBlur={() => handleFieldBlur("message")}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={`w-full resize-y rounded-xl border bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 ${
                    errors.message
                      ? "border-rose-500/70 focus:ring-rose-500/40"
                      : "border-white/15 focus:border-blue-500 focus:ring-blue-500/30"
                  }`}
                />
                {errors.message ? (
                  <p
                    id="message-error"
                    className="mt-1.5 text-xs text-rose-400"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {/* Status feedback (honest server response) */}
              {submitState.status === "success" ? (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <p>{submitState.message}</p>
                </div>
              ) : null}

              {submitState.status === "unconfigured" ||
              submitState.status === "error" ? (
                <div
                  role="alert"
                  className="mt-5 space-y-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-sm text-amber-100"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                    <p>{submitState.message}</p>
                  </div>
                  <div>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-lg border border-amber-400/40 bg-amber-500/15 px-3.5 py-2 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-500/25"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open Message in Email App</span>
                    </a>
                  </div>
                </div>
              ) : null}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-400">
                  Validated client &amp; server side. Zero spam.
                </p>
                <button
                  type="submit"
                  disabled={submitState.status === "submitting"}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 hover:from-blue-500 hover:to-cyan-500 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  {submitState.status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
