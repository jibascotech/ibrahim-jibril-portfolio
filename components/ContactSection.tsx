"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { DEVELOPER_PROFILE } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { CvDownloadButton } from "@/components/CvDownloadButton";
import { GitHubIcon } from "@/components/GitHubIcon";
import { LinkedInIcon } from "@/components/LinkedInIcon";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [deliveryMissing, setDeliveryMissing] = useState(false);

  function validateForm(): FormErrors {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (subject.trim().length < 3) {
      nextErrors.subject = "Please add a brief subject (at least 3 characters).";
    }
    if (message.trim().length < 10) {
      nextErrors.message =
        "Please include a message of at least 10 characters.";
    }
    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    setServerMessage("");
    setDeliveryMissing(false);

    const clientErrors = validateForm();
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) {
      setStatus("error");
      setServerMessage("Please review the highlighted fields below.");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          companyWebsite,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: FormErrors;
        deliveryConfigured?: boolean;
      };

      if (!response.ok || !payload.ok) {
        if (payload.errors) setErrors(payload.errors);
        if (payload.deliveryConfigured === false) {
          setDeliveryMissing(true);
        }
        setStatus("error");
        setServerMessage(
          payload.message ??
            "Unable to deliver your inquiry right now. Please try again or reach out directly."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        payload.message ?? "Your message has been delivered successfully."
      );
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setErrors({});
    } catch {
      setStatus("error");
      setServerMessage(
        "A network error occurred while sending your message. Please try again."
      );
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          title="Connect with Ibrahim Jibril"
          description="Reach out directly by Email, WhatsApp, LinkedIn, or GitHub, or submit an inquiry using the validated contact form."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="glass-panel rounded-2xl p-6">
              <h3 className="text-base font-semibold text-white">
                Direct Contact Channels
              </h3>
              <p className="mt-1.5 text-sm text-slate-400">
                Verified channels for engineering roles, freelance projects, and
                technical collaborations.
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href={DEVELOPER_PROFILE.contact.emailHref}
                  aria-label="Send email to jibascotech@gmail.com"
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5 transition hover:border-violet-500/45 hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-500/15 text-violet-300">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Email
                      </p>
                      <p className="truncate text-sm font-medium text-white">
                        {DEVELOPER_PROFILE.contact.email}
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-slate-500"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={DEVELOPER_PROFILE.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Start a WhatsApp chat with Ibrahim Jibril at +2349065913043"
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5 transition hover:border-emerald-500/45 hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/15 text-emerald-300">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        WhatsApp
                      </p>
                      <p className="truncate text-sm font-medium text-white">
                        {DEVELOPER_PROFILE.contact.whatsappDisplay}
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-slate-500"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={DEVELOPER_PROFILE.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Ibrahim Jibril LinkedIn profile in a new tab"
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5 transition hover:border-sky-500/45 hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/15 text-sky-300">
                      <LinkedInIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        LinkedIn
                      </p>
                      <p className="truncate text-sm font-medium text-white">
                        {DEVELOPER_PROFILE.contact.linkedinHandle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-slate-500"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={DEVELOPER_PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Ibrahim Jibril GitHub profile in a new tab"
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5 transition hover:border-violet-500/45 hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/15 text-blue-300">
                      <GitHubIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        GitHub
                      </p>
                      <p className="truncate text-sm font-medium text-white">
                        {DEVELOPER_PROFILE.contact.githubHandle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-slate-500"
                    aria-hidden="true"
                  />
                </a>

                <div className="flex items-center gap-3.5 rounded-xl border border-slate-800/90 bg-slate-950/55 p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/15 text-indigo-300">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Location
                    </p>
                    <p className="text-sm font-medium text-white">
                      {DEVELOPER_PROFILE.contact.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <CvDownloadButton variant="secondary" className="w-full" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-2xl p-6 sm:p-8"
            >
              <div className="hidden" aria-hidden="true">
                <label htmlFor="companyWebsite">Company Website</label>
                <input
                  id="companyWebsite"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={companyWebsite}
                  onChange={(e) => setCompanyWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Full Name <span className="text-violet-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "contact-name-error" : undefined
                    }
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                  />
                  {errors.name ? (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Email Address <span className="text-violet-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                  />
                  {errors.email ? (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-200"
                >
                  Subject <span className="text-violet-400">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (errors.subject) {
                      setErrors((prev) => ({ ...prev, subject: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? "contact-subject-error" : undefined
                  }
                  placeholder="Project collaboration, AI/ML role, or inquiry"
                  className="mt-2 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                />
                {errors.subject ? (
                  <p
                    id="contact-subject-error"
                    className="mt-1.5 text-xs text-rose-400"
                  >
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-200"
                >
                  Message <span className="text-violet-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  placeholder="Share context about your project, timeline, or question..."
                  className="mt-2 w-full resize-y rounded-xl border border-slate-700/80 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                />
                {errors.message ? (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 text-xs text-rose-400"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {status === "success" && serverMessage ? (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-sm text-emerald-200"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{serverMessage}</span>
                </div>
              ) : null}

              {status === "error" && serverMessage ? (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-200"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
                      aria-hidden="true"
                    />
                    <span>{serverMessage}</span>
                  </div>
                  {deliveryMissing ? (
                    <div className="mt-3 flex flex-wrap gap-2 pl-6">
                      <a
                        href={`${DEVELOPER_PROFILE.contact.emailHref}?subject=${encodeURIComponent(subject || "Portfolio Inquiry")}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/40 bg-violet-500/15 px-3 py-1.5 text-xs font-medium text-violet-100 transition hover:bg-violet-500/25"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Email App</span>
                      </a>
                      <a
                        href={DEVELOPER_PROFILE.contact.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-medium text-emerald-100 transition hover:bg-emerald-500/25"
                      >
                        <MessageCircle
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        <span>Message on WhatsApp</span>
                      </a>
                    </div>
                  ) : null}
                </div>
              ) : null}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-400">
                  Validated server-side via{" "}
                  <code className="font-mono text-slate-300">/api/contact</code>.
                </p>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition hover:from-violet-500 hover:to-blue-500 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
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
