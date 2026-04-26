import Link from "next/link";

export default function RootPage() {
  return (
    <main
      id="main-content"
      className="page-shell flex min-h-screen items-center justify-center px-6 py-16"
    >
      <div className="glass-panel w-full max-w-lg rounded-[2rem] p-8 text-center">
        <p className="eyebrow">Astrova</p>
        <h1 className="display-font mt-4 text-3xl font-semibold text-foreground">
          Choose your Astrova language
        </h1>
        <p className="mt-4 text-base leading-7 text-muted">
          Open the Turkish or English edition of the official Astrova website.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <Link
            prefetch={false}
            href="/tr"
            className="button-primary focus-ring px-6 py-3 text-sm"
          >
            Türkçe
          </Link>
          <Link
            prefetch={false}
            href="/en"
            className="button-secondary focus-ring px-6 py-3 text-sm"
          >
            English
          </Link>
        </div>
      </div>
    </main>
  );
}
