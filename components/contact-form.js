"use client";

import { useEffect, useState } from "react";

import { HoneypotField } from "@/components/honeypot-field";

const copyByLang = {
  en: {
    name: "Name",
    email: "Email",
    topic: "Topic",
    message: "Message",
    submit: "Send message",
    sending: "Sending...",
    success: "Thanks. Your message was received.",
    error: "The message could not be sent. Please try again.",
    requiredName: "Enter your name.",
    invalidEmail: "Enter a valid email address.",
    shortMessage: "Write at least 10 characters so the request is clear.",
    formSummary: "Check the highlighted fields before sending.",
    helper:
      "For account help, include the email address you used to sign in. Do not send passwords or sensitive professional details.",
    topics: [
      ["support", "Support"],
      ["account", "Account help"],
      ["correction", "Content correction"],
      ["partnership", "Partnership"],
      ["privacy", "Privacy request"],
    ],
  },
  tr: {
    name: "Ad",
    email: "E-posta",
    topic: "Konu",
    message: "Mesaj",
    submit: "Mesaj gönder",
    sending: "Gönderiliyor...",
    success: "Teşekkürler. Mesajın alındı.",
    error: "Mesaj gönderilemedi. Lütfen tekrar dene.",
    requiredName: "Adını yaz.",
    invalidEmail: "Geçerli bir e-posta adresi gir.",
    shortMessage: "Talebin anlaşılması için en az 10 karakter yaz.",
    formSummary: "Göndermeden önce işaretli alanları kontrol et.",
    helper:
      "Hesap desteği için girişte kullandığın e-posta adresini yaz. Şifre veya hassas profesyonel ayrıntı gönderme.",
    topics: [
      ["support", "Destek"],
      ["account", "Hesap desteği"],
      ["correction", "İçerik düzeltmesi"],
      ["partnership", "İş birliği"],
      ["privacy", "Gizlilik talebi"],
    ],
  },
};

function encodeForm(data) {
  return new URLSearchParams(data).toString();
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function describeBy(...ids) {
  const value = ids.filter(Boolean).join(" ");

  return value || undefined;
}

export function ContactForm({ lang }) {
  const copy = copyByLang[lang] || copyByLang.en;
  const [status, setStatus] = useState("idle");
  const [fieldErrors, setFieldErrors] = useState({});
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "support",
    message: "",
  });
  const feedbackId = "contact-form-feedback";
  const helperId = "contact-form-helper";

  useEffect(() => {
    const topic = new URLSearchParams(window.location.search).get("topic");
    const allowedTopics = new Set(copy.topics.map(([value]) => value));

    if (topic && allowedTopics.has(topic)) {
      setForm((current) => ({ ...current, topic }));
    }
  }, [copy.topics]);

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    if (fieldErrors[field]) {
      setFieldErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }

    if (status === "invalid" || status === "error" || status === "success") {
      setStatus("idle");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const nextFieldErrors = {};

    if (!form.name.trim()) {
      nextFieldErrors.name = copy.requiredName;
    }

    if (!isValidEmail(form.email)) {
      nextFieldErrors.email = copy.invalidEmail;
    }

    if (form.message.trim().length < 10) {
      nextFieldErrors.message = copy.shortMessage;
    }

    if (Object.keys(nextFieldErrors).length) {
      setFieldErrors(nextFieldErrors);
      setStatus("invalid");
      return;
    }

    setFieldErrors({});
    setStatus("loading");

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeForm({
          "form-name": "contact",
          "bot-field": "",
          language: lang,
          name: form.name.trim(),
          email: form.email.trim(),
          topic: form.topic,
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Contact form failed.");
      }

      setForm({ name: "", email: "", topic: "support", message: "" });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      name="contact"
      action="/__forms.html"
      method="POST"
      onSubmit={handleSubmit}
      className="mt-8 grid gap-4"
      aria-describedby={describeBy(helperId, status === "invalid" ? feedbackId : null)}
      noValidate
    >
      <input type="hidden" name="form-name" value="contact" />
      <input type="hidden" name="language" value={lang} />
      <HoneypotField id="contact-bot-field" />
      <p id={helperId} className="text-sm leading-7 text-muted">
        {copy.helper}
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <label className="text-sm font-semibold text-foreground" htmlFor="contact-name">
          {copy.name}
          </label>
          <input
            id="contact-name"
            name="name"
            required
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            className="input-field"
            autoComplete="name"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
          />
          {fieldErrors.name ? (
            <p id="contact-name-error" className="text-sm leading-6 text-red-700" role="alert">
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div className="grid gap-2">
          <label className="text-sm font-semibold text-foreground" htmlFor="contact-email">
          {copy.email}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            className="input-field"
            autoComplete="email"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
          />
          {fieldErrors.email ? (
            <p id="contact-email-error" className="text-sm leading-6 text-red-700" role="alert">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>
      </div>

      <label className="grid gap-2 text-sm font-semibold text-foreground" htmlFor="contact-topic">
        {copy.topic}
        <select
          id="contact-topic"
          name="topic"
          value={form.topic}
          onChange={(event) => updateField("topic", event.target.value)}
          className="input-field"
        >
          {copy.topics.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2 text-sm font-semibold text-foreground" htmlFor="contact-message">
        {copy.message}
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          rows={6}
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
          className="input-field min-h-40 resize-y"
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
        />
      </label>
      {fieldErrors.message ? (
        <p id="contact-message-error" className="text-sm leading-6 text-red-700" role="alert">
          {fieldErrors.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "loading"}
        className="button-primary focus-ring px-6 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        data-analytics-event="contact_submit"
        data-analytics-label={form.topic}
      >
        {status === "loading" ? copy.sending : copy.submit}
      </button>

      {status === "success" || status === "error" || status === "invalid" ? (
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
              ? copy.formSummary
              : copy.error}
        </p>
      ) : null}
    </form>
  );
}
