"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const profileCopy = {
  en: {
    displayName: "What should Astro-va call you?",
    birthDate: "Birth date",
    birthTime: "Birth time (optional)",
    relationshipStatus: "Relationship status",
    focusArea: "What should today's reading focus on?",
    tone: "Preferred reading tone",
    submit: "Save my profile",
    saving: "Saving...",
    success: "Your personal profile is ready.",
    helper:
      "These answers help Astro-va make your AI horoscope feel more personal.",
    options: {
      relationshipStatus: [
        ["single", "Single"],
        ["dating", "Dating"],
        ["relationship", "In a relationship"],
        ["complicated", "Complicated"],
        ["private", "Prefer not to say"],
      ],
      focusArea: [
        ["love", "Love"],
        ["career", "Career"],
        ["money", "Money"],
        ["energy", "Energy"],
        ["self-growth", "Self-growth"],
      ],
      tone: [
        ["soft", "Soft and supportive"],
        ["direct", "Direct and clear"],
        ["mystic", "Mystic and deep"],
        ["playful", "Playful and fun"],
      ],
    },
  },
  tr: {
    displayName: "Astro-va sana nasıl hitap etsin?",
    birthDate: "Doğum tarihi",
    birthTime: "Doğum saati (isteğe bağlı)",
    relationshipStatus: "İlişki durumu",
    focusArea: "Bugünkü yorum neye odaklansın?",
    tone: "Yorum tonu",
    submit: "Profilimi kaydet",
    saving: "Kaydediliyor...",
    success: "Kişisel profilin hazır.",
    helper:
      "Bu cevaplar Astro-va'nın AI burç yorumunu sana daha kişisel hazırlamasını sağlar.",
    options: {
      relationshipStatus: [
        ["single", "Bekar"],
        ["dating", "Flört"],
        ["relationship", "İlişkide"],
        ["complicated", "Karışık"],
        ["private", "Söylemek istemiyorum"],
      ],
      focusArea: [
        ["love", "Aşk"],
        ["career", "Kariyer"],
        ["money", "Para"],
        ["energy", "Enerji"],
        ["self-growth", "Kişisel gelişim"],
      ],
      tone: [
        ["soft", "Yumuşak ve destekleyici"],
        ["direct", "Net ve direkt"],
        ["mystic", "Mistik ve derin"],
        ["playful", "Eğlenceli"],
      ],
    },
  },
};

export function ProfileForm({ lang, profile }) {
  const router = useRouter();
  const copy = profileCopy[lang] || profileCopy.en;
  const [form, setForm] = useState({
    displayName: profile?.displayName || "",
    birthDate: profile?.birthDate || "",
    birthTime: profile?.birthTime || "",
    relationshipStatus: profile?.relationshipStatus || "private",
    focusArea: profile?.focusArea || "energy",
    tone: profile?.tone || "soft",
  });
  const [status, setStatus] = useState({
    loading: false,
    error: "",
    success: "",
  });

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ loading: true, error: "", success: "" });

    try {
      const response = await fetch("/api/profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          language: lang,
          ...form,
        }),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Unable to save profile.");
      }

      setStatus({ loading: false, error: "", success: copy.success });
      router.refresh();
      router.push(`/${lang}/ai-horoscope`);
    } catch (error) {
      setStatus({
        loading: false,
        error: error.message,
        success: "",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <p className="text-sm leading-7 text-muted">{copy.helper}</p>

      <label className="grid gap-2 text-sm font-medium text-foreground">
        {copy.displayName}
        <input
          value={form.displayName}
          onChange={(event) => updateField("displayName", event.target.value)}
          className="input-field"
          placeholder={lang === "tr" ? "Örn. Elif" : "E.g. Luna"}
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-foreground">
          {copy.birthDate}
          <input
            type="date"
            required
            value={form.birthDate}
            onChange={(event) => updateField("birthDate", event.target.value)}
            className="input-field"
          />
        </label>

        <label className="grid gap-2 text-sm font-medium text-foreground">
          {copy.birthTime}
          <input
            type="time"
            value={form.birthTime}
            onChange={(event) => updateField("birthTime", event.target.value)}
            className="input-field"
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm font-medium text-foreground">
        {copy.relationshipStatus}
        <select
          value={form.relationshipStatus}
          onChange={(event) =>
            updateField("relationshipStatus", event.target.value)
          }
          className="input-field"
        >
          {copy.options.relationshipStatus.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2 text-sm font-medium text-foreground">
        {copy.focusArea}
        <select
          value={form.focusArea}
          onChange={(event) => updateField("focusArea", event.target.value)}
          className="input-field"
        >
          {copy.options.focusArea.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2 text-sm font-medium text-foreground">
        {copy.tone}
        <select
          value={form.tone}
          onChange={(event) => updateField("tone", event.target.value)}
          className="input-field"
        >
          {copy.options.tone.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        disabled={status.loading}
        className="button-primary focus-ring px-6 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status.loading ? copy.saving : copy.submit}
      </button>

      {status.error ? <p className="text-sm text-rose-400">{status.error}</p> : null}
      {status.success ? (
        <p className="text-sm text-accent">{status.success}</p>
      ) : null}
    </form>
  );
}
