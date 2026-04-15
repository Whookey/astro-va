import { ContactForm } from "@/components/contact-form";

export function StaticContentPage({ lang, page, contact = false }) {
  return (
    <article className="glass-panel p-6 sm:p-8 lg:p-10">
      <p className="eyebrow">{page.eyebrow}</p>
      <h1 className="display-font mt-4 text-3xl font-semibold text-foreground sm:text-5xl">
        {page.title}
      </h1>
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
              <ul className="mt-4 grid gap-2 text-sm leading-6 text-muted">
                {section.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : null}

      {contact ? <ContactForm lang={lang} /> : null}
    </article>
  );
}
