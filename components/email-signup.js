"use client";

import { useState } from "react";

const copyByLang = {
  en: {
    eyebrow: "Weekly note",
    title: "Get a calm weekly astrology reminder",
    description:
      "Leave your email for future weekly summaries. This is a lightweight placeholder until the email provider is connected.",
    label: "Email address",
    placeholder: "you@example.com",
    submit: "Save my email",
    success: "Saved locally. Email delivery will be connected before launch.",
    invalid: "Enter a valid email address.",
    privacy: "No spam. You can use the site without signing up.",
  },
  tr: {
    eyebrow: "Haftalık not",
    title: "Sakin bir haftalık astroloji hatırlatıcısı al",
    description:
      "Gelecekteki haftalık özetler için e-postanı bırak. E-posta sağlayıcısı bağlanana kadar bu hafif bir yer tutucudur.",
    label: "E-posta adresi",
    placeholder: "sen@example.com",
    submit: "E-postamı kaydet",
    success: "Yerel olarak kaydedildi. E-posta gönderimi lansmandan önce bağlanacak.",
    invalid: "Geçerli bir e-posta adresi gir.",
    privacy: "Spam yok. Kaydolmadan da siteyi kullanabilirsin.",
  },
};

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function EmailSignup({ lang }) {
  const copy = copyByLang[lang] || copyByLang.en;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!isValidEmail(email)) {
      setStatus("invalid");
      return;
    }

    window.localStorage.setItem("astro-va:newsletter-email", email.trim());
    setStatus("success");
  }

  return (
    <section className="glass-panel rounded-[1.5rem] p-5 sm:rounded-[1.75rem] sm:p-6">
      <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr] lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            {copy.eyebrow}
          </p>
          <h2 className="display-font mt-2 text-2xl font-semibold text-foreground">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted">{copy.description}</p>
          <p className="mt-2 text-xs leading-6 text-muted">{copy.privacy}</p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-3">
          <label className="grid gap-2 text-sm font-semibold text-foreground">
            {copy.label}
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={copy.placeholder}
              className="input-field"
              autoComplete="email"
            />
          </label>
          <button type="submit" className="button-primary focus-ring px-6 py-3 text-sm">
            {copy.submit}
          </button>
          {status ? (
            <p
              className={`text-sm ${
                status === "success" ? "text-accent" : "text-rose-200"
              }`}
            >
              {status === "success" ? copy.success : copy.invalid}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
