"use client";

import { useState } from "react";
import { Send, Mail, MapPin, CheckCircle, Phone, Copy, Check, Github, Linkedin, Gitlab, Twitter, Instagram, ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AnimatedInView } from "@/components/animated-in-view";
import { trackEvent } from "@/components/google-tag-manager";

import { CONTACT_EMAIL, SOCIALS } from "@/lib/site";

const socials = [
  { label: "GitHub", href: SOCIALS.github, icon: Github },
  { label: "LinkedIn", href: SOCIALS.linkedin, icon: Linkedin },
  { label: "GitLab", href: SOCIALS.gitlab, icon: Gitlab },
  { label: "X (Twitter)", href: SOCIALS.twitter, icon: Twitter },
  { label: "Instagram", href: SOCIALS.instagram, icon: Instagram },
];

const fieldClass =
  "w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-[15px] outline-none transition-all duration-300 placeholder:text-muted/60 hover:border-border-strong focus:border-primary/60 focus:bg-background/80 focus:ring-4 focus:ring-primary/10";
const labelClass = "eyebrow mb-2.5 block";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    company: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      trackEvent("contact_email_copy");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSuccess(true);
        trackEvent("contact_form_submit");
        setFormData({ name: "", email: "", message: "", company: "" });
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        const data = await response.json().catch(() => ({}));
        setError(data.error ?? "Something went wrong.");
      }
    } catch (err) {
      console.error("Error submitting form:", err);
      setError("Network error.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="container mx-auto px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Contact"
        title="Let's talk"
        subtitle="Questions, roles or collaborations. I usually reply within a day or two."
      />

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-[1fr_1.25fr]">
        {/* Contact details */}
        <AnimatedInView className="flex flex-col gap-5">
          <Card className="flex-1 rounded-3xl p-8">
            <p className="eyebrow mb-6">Reach me directly</p>

            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div className="min-w-0">
                  <div className="eyebrow mb-1.5">Email</div>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    onClick={() => trackEvent("contact_email_click")}
                    className="break-all font-serif text-2xl leading-tight transition-colors hover:text-primary"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="mt-2.5 flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-foreground"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                    <span aria-live="polite">{copied ? "Copied to clipboard" : "Copy address"}</span>
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <div className="eyebrow mb-1.5">Phone</div>
                  <a href="tel:+919182342620" className="font-serif text-2xl leading-tight transition-colors hover:text-primary">
                    +91 91823 42620
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <div className="eyebrow mb-1.5">Location</div>
                  <div className="font-serif text-2xl leading-tight">Chennai, India</div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="rounded-3xl p-3">
            <ul className="grid grid-cols-3 gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center gap-2 rounded-2xl py-4 text-xs text-muted transition-colors hover:bg-foreground/[0.04] hover:text-foreground"
                  >
                    <Icon className="h-5 w-5 transition-colors group-hover:text-primary" />
                    <span className="flex items-center gap-0.5">
                      {label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        </AnimatedInView>

        {/* Contact form */}
        <AnimatedInView delay={0.1}>
          <Card className="h-full rounded-3xl p-8">
            <p className="eyebrow mb-6">Or send a message</p>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Honeypot field for bots; hidden from people and screen readers */}
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClass}>Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={fieldClass}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className={labelClass}>Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="What are you working on?"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={7}
                  className={`${fieldClass} resize-none`}
                />
              </div>
              <Button type="submit" variant="gold" disabled={isSubmitting} className="w-full" size="lg">
                {isSubmitting ? (
                  "Sending..."
                ) : isSuccess ? (
                  <>
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Message sent
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Send message
                  </>
                )}
              </Button>
              {isSuccess && (
                <p role="status" className="text-center text-sm text-muted">
                  Thanks, it&apos;s in my inbox. I&apos;ll get back to you soon.
                </p>
              )}
              {error && (
                <p role="alert" className="text-sm text-muted">
                  {error} You can also email me directly at{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary underline underline-offset-4">
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              )}
            </form>
          </Card>
        </AnimatedInView>
      </div>
    </div>
  );
}
