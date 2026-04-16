"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { getLocalizedZodiacPath, zodiacSigns } from "@/lib/zodiac";

const storageKeys = {
  sign: "astro-va:selected-sign",
  lastVisit: "astro-va:last-visit",
  streak: "astro-va:visit-streak",
};

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function getYesterdayKey() {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  return date.toISOString().slice(0, 10);
}

function getCopy(lang) {
  if (lang === "tr") {
    return {
      title: "Burcunu hatırlayalım",
      description:
        "Bir kez seç, sonraki ziyaretinde günlük yorumuna daha hızlı dön. Bu tercih yalnızca bu tarayıcıda saklanır.",
      label: "Burcum",
      save: "Kaydet",
      saved: "Kaydedildi",
      read: "Yorumuma git",
      streak: "ziyaret serisi",
      empty: "Burcunu seç",
    };
  }

  return {
      title: "Remember your sign",
      description:
        "Choose once and return to your daily reading faster next time. This preference stays only in this browser.",
    label: "My sign",
    save: "Save",
    saved: "Saved",
    read: "Read my sign",
    streak: "visit streak",
    empty: "Choose your sign",
  };
}

export function SignMemory({ lang }) {
  const copy = getCopy(lang);
  const [selectedSign, setSelectedSign] = useState("");
  const [saved, setSaved] = useState(false);
  const [streak, setStreak] = useState(1);

  useEffect(() => {
    const storedSign = window.localStorage.getItem(storageKeys.sign) || "";
    const lastVisit = window.localStorage.getItem(storageKeys.lastVisit);
    const storedStreak = Number(window.localStorage.getItem(storageKeys.streak)) || 0;
    const today = getTodayKey();
    const yesterday = getYesterdayKey();
    const nextStreak =
      lastVisit === today
        ? Math.max(1, storedStreak)
        : lastVisit === yesterday
          ? storedStreak + 1
          : 1;

    window.requestAnimationFrame(() => {
      setSelectedSign(storedSign);
      setStreak(nextStreak);
    });
    window.localStorage.setItem(storageKeys.lastVisit, today);
    window.localStorage.setItem(storageKeys.streak, String(nextStreak));
  }, []);

  const selectedZodiac = useMemo(
    () => zodiacSigns.find((sign) => sign.key === selectedSign),
    [selectedSign],
  );
  const selectedPath = selectedSign
    ? getLocalizedZodiacPath(lang, selectedSign)
    : `/${lang}/horoscopes`;

  function handleSave() {
    if (!selectedSign) {
      return;
    }

    window.localStorage.setItem(storageKeys.sign, selectedSign);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1600);
  }

  return (
    <section className="glass-panel p-5 sm:p-6">
      <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="eyebrow text-xs">
            {streak} {copy.streak}
          </p>
          <h2 className="display-font mt-2 text-2xl font-semibold text-foreground">
            {copy.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
            {copy.description}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
          <label className="grid gap-2 text-sm font-semibold text-foreground">
            {copy.label}
            <select
              value={selectedSign}
              onChange={(event) => setSelectedSign(event.target.value)}
              className="input-field min-w-[180px]"
            >
              <option value="">{copy.empty}</option>
              {zodiacSigns.map((sign) => (
                <option key={sign.key} value={sign.key}>
                  {sign.names[lang]}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={handleSave}
            disabled={!selectedSign}
            className="button-secondary focus-ring self-end px-5 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {saved ? copy.saved : copy.save}
          </button>
          <Link prefetch={false}
            href={selectedPath}
            className="button-primary focus-ring self-end px-5 py-3 text-sm sm:w-auto"
          >
            {selectedZodiac ? copy.read : copy.empty}
          </Link>
        </div>
      </div>
    </section>
  );
}
