"use client";

import { useState } from "react";

const copyByLang = {
  en: {
    eyebrow: "Weekly note",
    title: "Get one calm astrology note each week",
    description:
      "Receive a short editorial reminder with sign-season themes and new Astro-va pages.",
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
      "Burç sezonu temaları ve yeni Astro-va sayfaları için kısa bir editoryal hatırlatma al.",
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
    <section className="scroll-reveal glass-panel p-5 sm:p-6">
      <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr] lg:items-end">
        <div>
          <p className="eyebrow text-xs">{copy.eyebrow}</p>
          <h2 className="display-font mt-2 text-2xl font-semibold text-foreground">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted">{copy.description}</p>
          <p className="mt-2 text-xs leading-6 text-muted">{copy.privacy}</p>
        </div>

        <form
          name="newsletter"
          action="/__forms.html"
          method="POST"
          onSubmit={handleSubmit}
          className="grid gap-3"
        >
          <input type="hidden" name="form-name" value="newsletter" />
          <p className="hidden">
            <label>
              Do not fill this out: <input name="bot-field" />
            </label>
          </p>
          <label className="grid gap-2 text-sm font-semibold text-foreground">
            {copy.label}
            <input
              name="email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={copy.placeholder}
              className="input-field"
              autoComplete="email"
            />
          </label>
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
              className={`text-sm ${
                status === "success" ? "text-accent-strong" : "text-rose-200"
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
