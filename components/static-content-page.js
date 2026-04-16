import { ContactForm } from "@/components/contact-form";
import { formatDisplayDate } from "@/lib/date";
import { editorialLastUpdated } from "@/lib/editorial";

export function StaticContentPage({ lang, page, contact = false }) {
  return (
    <article className="glass-panel p-6 sm:p-8 lg:p-10">
      <p className="eyebrow">{page.eyebrow}</p>
      <h1 className="display-font mt-4 text-3xl font-semibold text-foreground sm:text-5xl">
        {page.title}
      </h1>
      <p className="mt-3 text-xs leading-6 text-muted">
        {lang === "tr" ? "Son gözden geçirme" : "Last reviewed"}:{" "}
        {formatDisplayDate(new Date(page.lastUpdated || editorialLastUpdated), lang)}
      </p>
      <div className="mt-6 grid gap-4 text-sm leading-7 text-muted sm:text-base">
        {page.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {page.sections?.length ? (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {page.sections.map((section) => (
            <section key={section.title} className="meta-item">
              <h2 className="display-font text-xl font-semibold text-foreground">
                {section.title}
              </h2>
              <ul className="mt-4 grid list-disc gap-2 pl-5 text-sm leading-6 text-muted">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : null}

      {page.faq?.length ? (
        <section className="mt-8 border-t border-line pt-8">
          <h2 className="display-font text-2xl font-semibold text-foreground">
            {lang === "tr" ? "Sık sorulanlar" : "Frequently asked questions"}
          </h2>
          <div className="mt-5 grid gap-3">
            {page.faq.map((item) => (
              <details
                key={item.question}
                className="rounded-lg border border-line bg-surface-strong px-4 py-3"
              >
                <summary className="min-h-11 cursor-pointer py-2 text-sm font-semibold text-foreground">
                  {item.question}
                </summary>
                <p className="mt-3 text-sm leading-7 text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      {contact ? <ContactForm lang={lang} /> : null}
    </article>
  );
}
