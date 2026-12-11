"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

type FormStatus = "idle" | "submitting" | "success" | "needs_config" | "error";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const formEndpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT?.trim();

  const isValidEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDraft = async () => {
    try {
      const draft = `To: ${PERSONAL_INFO.contact.email}\nSubject: ${subject}\nFrom: ${name} <${email}>\n\n${message}`;
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      setCopiedDraft(false);
    }
  };

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(subject || `Portfolio Inquiry from ${name || "Visitor"}`);
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    return `mailto:${PERSONAL_INFO.contact.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setStatus("error");
      setStatusMessage("Please fill out all fields before sending.");
      return;
    }

    if (!isValidEmail(email)) {
      setStatus("error");
      setStatusMessage("Please enter a valid email address.");
      return;
    }

    if (!formEndpoint) {
      setStatus("needs_config");
      setStatusMessage(
        "Direct web form delivery requires setting NEXT_PUBLIC_CONTACT_FORM_ENDPOINT (e.g., Formspree). You can send your message right away via your email client below."
      );
      return;
    }

    try {
      setStatus("submitting");
      setStatusMessage("");
      const res = await fetch(formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!res.ok) {
        throw new Error(`Form service returned ${res.status}`);
      }

      setStatus("success");
      setStatusMessage("Thank you! Your message has been sent successfully.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setStatusMessage(
        "Unable to submit through the form endpoint right now. Please use the email button below or email directly."
      );
    }
  };

  return (
    <section id="contact" className="relative border-t border-[#505081]/20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Connect & Collaborate"
          description="Open to academic collaborations, software projects, competitive programming discussions, and internship or learning opportunities."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Column */}
          <Reveal className="lg:col-span-5 space-y-4">
            <div className="glass-surface glass-surface-hover rounded-2xl p-5 flex items-start justify-between gap-4">
              <div className="flex items-start gap-4 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#505081]/60 bg-[#0F0E47]/80 text-[#8686AC]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#8686AC]">
                    Email
                  </p>
                  <a
                    href={`mailto:${PERSONAL_INFO.contact.email}`}
                    className="mt-0.5 block text-sm sm:text-base font-semibold text-[#F4F5FB] hover:text-white truncate"
                  >
                    {PERSONAL_INFO.contact.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="shrink-0 rounded-xl border border-[#505081]/60 bg-[#0F0E47]/70 p-2 text-[#C8C9E2] hover:border-[#8686AC] hover:text-white cursor-pointer"
              >
                {copiedEmail ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <a
              href={PERSONAL_INFO.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-surface glass-surface-hover rounded-2xl p-5 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#505081]/60 bg-[#0F0E47]/80 text-[#8686AC]">
                  <Github className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#8686AC]">
                    GitHub
                  </p>
                  <p className="mt-0.5 text-sm sm:text-base font-semibold text-[#F4F5FB] truncate">
                    github.com/tanbin69
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[#8686AC] group-hover:text-white transition-colors shrink-0" />
            </a>

            <a
              href={PERSONAL_INFO.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-surface glass-surface-hover rounded-2xl p-5 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#505081]/60 bg-[#0F0E47]/80 text-[#8686AC]">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#8686AC]">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 text-sm sm:text-base font-semibold text-[#F4F5FB] truncate">
                    linkedin.com/in/tanbin-ahamed-bhuyan
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[#8686AC] group-hover:text-white transition-colors shrink-0" />
            </a>

            <div className="glass-surface rounded-2xl p-5 flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#505081]/60 bg-[#0F0E47]/80 text-[#8686AC]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#8686AC]">
                  Location
                </p>
                <p className="mt-0.5 text-sm sm:text-base font-semibold text-[#F4F5FB]">
                  {PERSONAL_INFO.contact.location}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Contact Form Column */}
          <Reveal delay={0.1} className="lg:col-span-7 glass-surface rounded-3xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#C8C9E2] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#505081]/60 bg-[#090830]/80 px-4 py-3 text-sm text-[#F4F5FB] placeholder:text-[#8686AC]/70 focus:border-[#8686AC] focus:outline-none focus:ring-2 focus:ring-[#8686AC]/30 transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#C8C9E2] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#505081]/60 bg-[#090830]/80 px-4 py-3 text-sm text-[#F4F5FB] placeholder:text-[#8686AC]/70 focus:border-[#8686AC] focus:outline-none focus:ring-2 focus:ring-[#8686AC]/30 transition"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#C8C9E2] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project inquiry, collaboration, or greeting"
                  className="w-full rounded-xl border border-[#505081]/60 bg-[#090830]/80 px-4 py-3 text-sm text-[#F4F5FB] placeholder:text-[#8686AC]/70 focus:border-[#8686AC] focus:outline-none focus:ring-2 focus:ring-[#8686AC]/30 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#C8C9E2] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-[#505081]/60 bg-[#090830]/80 px-4 py-3 text-sm text-[#F4F5FB] placeholder:text-[#8686AC]/70 focus:border-[#8686AC] focus:outline-none focus:ring-2 focus:ring-[#8686AC]/30 transition resize-y"
                />
              </div>

              {status !== "idle" && statusMessage ? (
                <div
                  role="status"
                  className={`rounded-xl border p-4 text-xs sm:text-sm flex flex-col gap-3 ${
                    status === "success"
                      ? "border-emerald-400/40 bg-emerald-950/40 text-emerald-200"
                      : status === "needs_config"
                        ? "border-amber-400/40 bg-amber-950/35 text-amber-100"
                        : "border-rose-400/40 bg-rose-950/40 text-rose-200"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {status === "success" ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-300" />
                    ) : (
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    )}
                    <span>{statusMessage}</span>
                  </div>
                  {(status === "needs_config" || status === "error") ? (
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#505081] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#62629A] transition-colors"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open in Email Client</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#505081]/60 bg-[#0F0E47]/70 px-3 py-2 text-xs font-medium text-[#E2E4F3] hover:border-[#8686AC] hover:text-white transition-colors cursor-pointer"
                      >
                        {copiedDraft ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            <span>Draft Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : null}
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-[11px] text-[#8686AC]">
                  {formEndpoint
                    ? "Connected to configured form delivery endpoint."
                    : "Note: Set NEXT_PUBLIC_CONTACT_FORM_ENDPOINT for direct serverless form delivery, or use email fallback."}
                </p>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#505081] to-[#3B3B70] px-6 py-3 text-sm font-semibold text-white border border-[#8686AC]/55 shadow-[0_8px_24px_rgba(80,80,129,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8686AC] disabled:opacity-60 cursor-pointer"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
