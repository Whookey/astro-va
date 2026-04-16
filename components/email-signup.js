"use client";

import { useState } from "react";

import { HoneypotField } from "@/components/honeypot-field";

const copyByLang = {
  en: {
    eyebrow: "Weekly note",
    title: "Get one calm astrology note each week",
    description:
      "Receive a short editorial reminder with sign-season themes, useful guide links, and one practical reflection prompt. It is the honest path for future member updates too.",
    benefits: ["One useful prompt", "No daily noise", "Future updates here"],
    label: "Email address",
    placeholder: "you@example.com",
    submit: "Join the list",
    sending: "Sending...",
    success: "Thanks. Your request was received.",
    invalid: "Enter a valid email address.",
    error: "The form could not be sent. Please try again.",
    privacy: "No spam. You can unsubscribe from future emails.",
  },
  tr: {
    eyebrow: "Haftalık not",
    title: "Her hafta sakin bir astroloji notu al",
    description:
      "Burç sezonu temaları, faydalı rehber linkleri ve tek pratik yansıtma sorusu için kısa bir editoryal hatırlatma al. Gelecek üye güncellemeleri için dürüst yol da burası.",
    benefits: ["Tek işe yarar soru", "Günlük gürültü yok", "Gelecek güncellemeleri"],
    label: "E-posta adresi",
    placeholder: "sen@example.com",
    submit: "Listeye katıl",
    sending: "Gönderiliyor...",
    success: "Teşekkürler. Talebin alındı.",
    invalid: "Geçerli bir e-posta adresi gir.",
    error: "Form gönderilemedi. Lütfen tekrar dene.",
    privacy: "Spam yok. Gelecekteki e-postalardan ayrılabilirsin.",
  },
};

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function encodeForm(data) {
  return new URLSearchParams(data).toString();
}

export function EmailSignup({ lang }) {
  const copy = copyByLang[lang] || copyByLang.en;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const feedbackId = "newsletter-feedback";
  const helpId = "newsletter-help";

  async function handleSubmit(event) {
    event.preventDefault();

    if (!isValidEmail(email)) {
      setStatus("invalid");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeForm({
          "form-name": "newsletter",
          "bot-field": "",
          language: lang,
          email: email.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Newsletter form failed.");
      }

      setEmail("");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="newsletter" className="scroll-reveal glass-panel p-5 sm:p-6">
      <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr] lg:items-end">
        <div>
          <p className="eyebrow text-xs">{copy.eyebrow}</p>
          <h2 className="display-font mt-2 text-2xl font-semibold text-foreground">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted">{copy.description}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {copy.benefits.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-line bg-surface-strong px-3 py-2 text-xs font-semibold text-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <form
          name="newsletter"
          action="/__forms.html"
          method="POST"
          onSubmit={handleSubmit}
          className="grid gap-3"
          aria-describedby={`${helpId} ${status !== "idle" && status !== "loading" ? feedbackId : ""}`.trim()}
          noValidate
        >
          <input type="hidden" name="form-name" value="newsletter" />
          <HoneypotField id="newsletter-bot-field" />
          <label className="grid gap-2 text-sm font-semibold text-foreground" htmlFor="newsletter-email">
            {copy.label}
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);

                if (status === "invalid" || status === "error" || status === "success") {
                  setStatus("idle");
                }
              }}
              placeholder={copy.placeholder}
              className="input-field"
              autoComplete="email"
              aria-invalid={status === "invalid"}
              aria-describedby={status === "invalid" ? `${helpId} ${feedbackId}` : helpId}
            />
          </label>
          <p id={helpId} className="text-xs leading-5 text-muted">
            {copy.privacy}
          </p>
          <input type="hidden" name="language" value={lang} />
          <button
            type="submit"
            disabled={status === "loading"}
            className="button-primary focus-ring px-6 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-70"
            data-analytics-event="newsletter_submit"
            data-analytics-label={lang}
          >
            {status === "loading" ? copy.sending : copy.submit}
          </button>
          {status !== "idle" && status !== "loading" ? (
            <p
              id={feedbackId}
              className={`rounded-lg px-4 py-3 text-sm leading-6 ${
                status === "success"
                  ? "border border-accent/30 bg-accent-soft text-accent-strong"
                  : "border border-red-300/40 bg-red-50 text-red-700"
              }`}
              role={status === "success" ? "status" : "alert"}
            >
              {status === "success"
                ? copy.success
                : status === "invalid"
                  ? copy.invalid
                  : copy.error}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
