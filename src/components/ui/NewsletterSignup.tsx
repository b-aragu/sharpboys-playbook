"use client";

import { useState, FormEvent } from "react";

interface NewsletterSignupProps {
  variant?: "inline" | "section" | "footer";
  className?: string;
}

export default function NewsletterSignup({ variant = "section", className = "" }: NewsletterSignupProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      // TODO: Replace with actual API endpoint
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setStatus("success");
        setMessage("Thanks for subscribing! Check your inbox for confirmation.");
        setEmail("");
      } else {
        const data = await response.json().catch(() => ({}));
        setStatus("error");
        setMessage(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection and try again.");
    }
  };

  const baseStyles = "font-ui";
  const sectionStyles = "py-16 md:py-24 bg-[#0E1330] dark:bg-[#0B0F2A] text-white";
  const inlineStyles = "py-8 bg-[#F9FAFC] dark:bg-[#0E1330] border-t border-[#DDE0EE] dark:border-[#2A305A]";
  const footerStyles = "py-8";

  const containerStyles = "container-standard";

  if (variant === "section") {
    return (
      <section className={`${sectionStyles} ${className}`} aria-labelledby="newsletter-heading">
        <div className={containerStyles}>
          <div className="max-w-2xl mx-auto text-center">
            <h2 id="newsletter-heading" className="font-display text-3xl md:text-4xl font-normal tracking-tight mb-4">
              Good information travels.
            </h2>
            <p className="text-lg md:text-xl text-[#DDE0EE] dark:text-[#8A90B8] mb-8 leading-relaxed">
              Get useful tools, opportunities and practical insights in your inbox. No spam, just the playbook.
            </p>

            <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto" noValidate>
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="visually-hidden">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  disabled={status === "submitting" || status === "success"}
                  className="flex-1 px-4 py-4 text-lg bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#FFD63A] focus:ring-2 focus:ring-[#FFD63A]/20 transition-all disabled:opacity-50"
                  autoComplete="email"
                  required
                  aria-describedby={status === "success" ? "success-message" : status === "error" ? "error-message" : undefined}
                />
                <button
                  type="submit"
                  disabled={status === "submitting" || status === "success"}
                  className="btn btn-accent btn-lg whitespace-nowrap disabled:opacity-50"
                  aria-busy={status === "submitting"}
                >
                  {status === "submitting" ? (
                    <>
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Subscribing…
                    </>
                  ) : status === "success" ? (
                    <>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      Subscribed
                    </>
                  ) : (
                    "Subscribe"
                  )}
                </button>
              </div>

              {status === "success" && (
                <p id="success-message" className="mt-3 text-sm text-[#FFD63A] animate-fade-in" role="status">
                  {message}
                </p>
              )}

              {status === "error" && (
                <p id="error-message" className="mt-3 text-sm text-red-400 animate-fade-in" role="alert">
                  {message}
                </p>
              )}
            </form>

            <p className="mt-4 text-sm text-[#8A90B8] dark:text-[#5B6085]">
              By subscribing, you agree to our <a href="/privacy" className="underline hover:text-white">Privacy Policy</a>. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (variant === "inline") {
    return (
      <div className={`${inlineStyles} ${className}`}>
        <div className={containerStyles}>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto" noValidate>
            <p className="font-display text-xl font-normal text-[#0E1330] dark:text-white whitespace-nowrap">
              Good information travels.
            </p>
            <div className="flex flex-1 gap-2">
              <label htmlFor="newsletter-email-inline" className="visually-hidden">
                Email address
              </label>
              <input
                id="newsletter-email-inline"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                disabled={status === "submitting" || status === "success"}
                className="flex-1 px-4 py-3 bg-white border border-[#DDE0EE] dark:border-[#2A305A] dark:bg-[#1E2560] rounded-lg text-[#0E1330] dark:text-white placeholder-[#5B6085] dark:placeholder-[#8A90B8] focus:outline-none focus:border-[#16248F] focus:ring-2 focus:ring-[#16248F]/20 transition-all disabled:opacity-50"
                autoComplete="email"
                required
              />
              <button
                type="submit"
                disabled={status === "submitting" || status === "success"}
                className="btn btn-primary whitespace-nowrap disabled:opacity-50"
                aria-busy={status === "submitting"}
              >
                {status === "submitting" ? "Subscribing…" : status === "success" ? "Subscribed" : "Subscribe"}
              </button>
            </div>
            <p className="text-sm text-[#5B6085] dark:text-[#8A90B8] sm:hidden">
              By subscribing, you agree to our <a href="/privacy" className="link">Privacy Policy</a>.
            </p>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className={`${footerStyles} ${className}`}>
      <form onSubmit={handleSubmit} className="max-w-md mx-auto" noValidate>
        <label htmlFor="newsletter-email-footer" className="visually-hidden">
          Email address
        </label>
        <div className="flex gap-2">
          <input
            id="newsletter-email-footer"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            disabled={status === "submitting" || status === "success"}
            className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#FFD63A] focus:ring-2 focus:ring-[#FFD63A]/20 transition-all disabled:opacity-50"
            autoComplete="email"
            required
          />
          <button
            type="submit"
            disabled={status === "submitting" || status === "success"}
            className="btn btn-accent whitespace-nowrap disabled:opacity-50"
            aria-busy={status === "submitting"}
          >
            {status === "submitting" ? "…" : status === "success" ? "✓" : "→"}
          </button>
        </div>
        {status === "success" && (
          <p className="mt-2 text-sm text-[#FFD63A] animate-fade-in" role="status">
            {message}
          </p>
        )}
        {status === "error" && (
          <p className="mt-2 text-sm text-red-400 animate-fade-in" role="alert">
            {message}
          </p>
        )}
      </form>
    </div>
  );
}