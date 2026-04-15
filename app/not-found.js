import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="page-shell flex min-h-screen items-center justify-center px-6 py-16">
      <div className="glass-panel w-full max-w-lg p-8 text-center sm:p-10">
        <p className="eyebrow">404</p>
        <h1 className="display-font mt-4 text-3xl font-semibold text-foreground sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 text-base leading-7 text-muted">
          This path is outside the current horoscope map. Start from the
          English or Turkish homepage.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link prefetch={false}
            href="/en"
            className="button-primary focus-ring px-6 py-3 text-sm"
          >
            Go to /en
          </Link>
          <Link prefetch={false}
            href="/tr"
            className="button-secondary focus-ring px-6 py-3 text-sm"
          >
            Go to /tr
          </Link>
        </div>
      </div>
    </main>
  );
}
