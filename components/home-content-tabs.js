"use client";

import { useState } from "react";

const copyByLang = {
  tr: [
    ["personal", "Benim günüm"],
    ["signs", "Burçlar"],
    ["discover", "Keşfet"],
  ],
  en: [
    ["personal", "My day"],
    ["signs", "Signs"],
    ["discover", "Discover"],
  ],
};

export function HomeContentTabs({ lang, personal, signs, discover }) {
  const tabs = copyByLang[lang] || copyByLang.en;
  const [activeTab, setActiveTab] = useState("personal");
  const panels = {
    personal,
    signs,
    discover,
  };

  return (
    <section className="mt-6">
      <div
        className="home-tabs sticky top-2 z-20 grid grid-cols-3 gap-2 rounded-lg border border-line bg-background/86 p-1 backdrop-blur"
        role="tablist"
        aria-label={lang === "tr" ? "Ana sayfa sekmeleri" : "Homepage tabs"}
      >
        {tabs.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={activeTab === id}
            aria-controls={`home-panel-${id}`}
            id={`home-tab-${id}`}
            onClick={() => setActiveTab(id)}
            className={`focus-ring min-h-11 rounded-lg px-3 py-2 text-sm font-bold transition ${
              activeTab === id
                ? "bg-foreground text-background"
                : "text-foreground hover:bg-surface-strong"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-4">
        {tabs.map(([id]) => (
          <div
            key={id}
            role="tabpanel"
            id={`home-panel-${id}`}
            aria-labelledby={`home-tab-${id}`}
            hidden={activeTab !== id}
          >
            {panels[id]}
          </div>
        ))}
      </div>
    </section>
  );
}
