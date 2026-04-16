"use client";

import { useState } from "react";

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
    topics: [
      ["support", "Support"],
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
    topics: [
      ["support", "Destek"],
      ["correction", "İçerik düzeltmesi"],
      ["partnership", "İş birliği"],
      ["privacy", "Gizlilik talebi"],
    ],
  },
};

function encodeForm(data) {
  return new URLSearchParams(data).toString();
}

export function ContactForm({ lang }) {
  const copy = copyByLang[lang] || copyByLang.en;
  const [status, setStatus] = useState("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "support",
    message: "",
  });

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeForm({
          "form-name": "contact",
          "bot-field": "",
          language: lang,
          ...form,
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
    >
      <input type="hidden" name="form-name" value="contact" />
      <input type="hidden" name="language" value={lang} />
      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="bot-field"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-foreground">
          {copy.name}
          <input
            name="name"
            required
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            className="input-field"
            autoComplete="name"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-foreground">
          {copy.email}
          <input
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            className="input-field"
            autoComplete="email"
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm font-semibold text-foreground">
        {copy.topic}
        <select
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

      <label className="grid gap-2 text-sm font-semibold text-foreground">
        {copy.message}
        <textarea
          name="message"
          required
          minLength={10}
          rows={6}
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
          className="input-field min-h-40 resize-y"
        />
      </label>

      <button
        type="submit"
        disabled={status === "loading"}
        className="button-primary focus-ring px-6 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        data-analytics-event="contact_submit"
        data-analytics-label={form.topic}
      >
        {status === "loading" ? copy.sending : copy.submit}
      </button>

      {status === "success" || status === "error" ? (
        <p
          className={`rounded-lg px-4 py-3 text-sm leading-6 ${
            status === "success"
              ? "border border-accent/30 bg-accent-soft text-accent-strong"
              : "border border-red-300/40 bg-red-50 text-red-700"
          }`}
          role={status === "success" ? "status" : "alert"}
        >
          {status === "success" ? copy.success : copy.error}
        </p>
      ) : null}
    </form>
  );
}
