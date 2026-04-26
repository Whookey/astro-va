"use client";

import { useId, useState } from "react";

import { HoneypotField } from "@/components/honeypot-field";
import { getStoreLinks } from "@/lib/app-config";
import { zodiacSigns } from "@/lib/zodiac";

const copyByLang = {
  en: {
    eyebrow: "Early access",
    title: "Be one of the first inside Astrova",
    description:
      "Join the early access list to hear about launch timing, test invites, and future download availability. Early members are first in line for founder-style product updates.",
    email: "Email address",
    zodiac: "Zodiac sign",
    username: "Preferred username (optional)",
    submit: "Join early access",
    sending: "Sending...",
    success: "Thanks. Your early access request was received.",
    invalidEmail: "Enter a valid email address.",
    zodiacHelp: "Choose the sign you want to start with in Astrova.",
    privacy:
      "Your details are used to contact you about Astrova access and launch updates. We do not promise availability dates before they are confirmed.",
    storeTitle: "Download Astrova",
    storeDescription:
      "Astrova is live. Choose your store and start with your sign today.",
    appStore: "Download on the App Store",
    googlePlay: "Get it on Google Play",
  },
  tr: {
    eyebrow: "Erken erişim",
    title: "Astrova'ya ilk katılanlardan biri ol",
    description:
      "Lansman zamanı, test davetleri ve gelecekteki indirme duyuruları için erken erişim listesine katıl. İlk üyeler ürün güncellemelerini ilk duyanlar arasında yer alır.",
    email: "E-posta adresi",
    zodiac: "Burcun",
    username: "Tercih ettiğin kullanıcı adı (isteğe bağlı)",
    submit: "Erken erişime katıl",
    sending: "Gönderiliyor...",
    success: "Teşekkürler. Erken erişim talebin alındı.",
    invalidEmail: "Geçerli bir e-posta adresi gir.",
    zodiacHelp: "Astrova'da başlamak istediğin burcu seç.",
    privacy:
      "Bilgilerin Astrova erişimi ve lansman güncellemeleri için kullanılır. Kesinleşmeyen yayın tarihleri vaat edilmez.",
    storeTitle: "Astrova'yı indir",
    storeDescription:
      "Astrova yayında. Mağazanı seç ve bugün burcunla başla.",
    appStore: "App Store'dan indir",
    googlePlay: "Google Play'den indir",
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
  const [zodiac, setZodiac] = useState("");
  const [username, setUsername] = useState("");
  const [status, setStatus] = useState("idle");
  const feedbackId = useId();
  const storeLinks = getStoreLinks();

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
          "form-name": "early-access",
          "bot-field": "",
          language: lang,
          email: email.trim(),
          zodiac,
          username: username.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Early access form failed.");
      }

      setEmail("");
      setZodiac("");
      setUsername("");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (storeLinks.hasStoreLinks) {
    return (
      <section id="download" className="scroll-reveal glass-panel p-6 sm:p-8">
        <p className="eyebrow cosmic-kicker">{copy.eyebrow}</p>
        <h2 className="display-font mt-3 text-3xl font-semibold text-foreground">
          {copy.storeTitle}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{copy.storeDescription}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {storeLinks.appStoreUrl ? (
            <a
              href={storeLinks.appStoreUrl}
              className="button-primary focus-ring px-6 py-3 text-sm"
            >
              {copy.appStore}
            </a>
          ) : null}
          {storeLinks.googlePlayUrl ? (
            <a
              href={storeLinks.googlePlayUrl}
              className="button-secondary focus-ring px-6 py-3 text-sm"
            >
              {copy.googlePlay}
            </a>
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section id="early-access" className="scroll-reveal glass-panel p-6 sm:p-8">
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
        <div>
          <p className="eyebrow cosmic-kicker">{copy.eyebrow}</p>
          <h2 className="display-font mt-3 text-3xl font-semibold text-foreground">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted">{copy.description}</p>
          <p className="mt-5 rounded-2xl border border-gold/20 bg-gold-soft px-4 py-3 text-sm leading-6 text-foreground/90">
            {lang === "tr"
              ? "İlk katılanlardan ol. Kurucu üye niteliğindeki erken topluluk güncellemelerini kaçırma."
              : "Join early and stay close to founder-style product updates as Astrova grows."}
          </p>
        </div>

        <form
          name="early-access"
          action="/__forms.html"
          method="POST"
          onSubmit={handleSubmit}
          className="grid gap-3"
          noValidate
        >
          <input type="hidden" name="form-name" value="early-access" />
          <input type="hidden" name="language" value={lang} />
          <HoneypotField id="early-access-bot-field" />

          <label className="grid gap-2 text-sm font-semibold text-foreground" htmlFor="early-access-email">
            {copy.email}
            <input
              id="early-access-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setStatus("idle");
              }}
              className="input-field"
              aria-invalid={status === "invalid"}
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold text-foreground" htmlFor="early-access-zodiac">
            {copy.zodiac}
            <select
              id="early-access-zodiac"
              name="zodiac"
              value={zodiac}
              onChange={(event) => setZodiac(event.target.value)}
              className="input-field"
              aria-describedby={`${feedbackId}-help`}
            >
              <option value="">{lang === "tr" ? "Burç seç" : "Choose a sign"}</option>
              {zodiacSigns.map((sign) => (
                <option key={sign.key} value={sign.key}>
                  {sign.names[lang]}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2 text-sm font-semibold text-foreground" htmlFor="early-access-username">
            {copy.username}
            <input
              id="early-access-username"
              name="username"
              type="text"
              maxLength={32}
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className="input-field"
            />
          </label>

          <p id={`${feedbackId}-help`} className="text-xs leading-6 text-muted">
            {copy.zodiacHelp}
          </p>
          <p className="text-xs leading-6 text-muted">{copy.privacy}</p>

          <button
            type="submit"
            disabled={status === "loading"}
            className="button-primary focus-ring px-6 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "loading" ? copy.sending : copy.submit}
          </button>

          {status === "success" || status === "invalid" || status === "error" ? (
            <p
              className={`rounded-2xl px-4 py-3 text-sm leading-6 ${
                status === "success"
                  ? "border border-accent/30 bg-accent-soft text-accent-strong"
                  : "border border-red-300/40 bg-red-50 text-red-700"
              }`}
              role={status === "success" ? "status" : "alert"}
            >
              {status === "success"
                ? copy.success
                : status === "invalid"
                  ? copy.invalidEmail
                  : lang === "tr"
                    ? "Form gönderilemedi. Lütfen tekrar dene."
                    : "The form could not be sent. Please try again."}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
