import Link from "next/link";

const NAV = [
  { href: "/listings", label: "Browse" },
  { href: "/match", label: "Find my match" },
  { href: "/#trust", label: "How flags work" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight text-zinc-900">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-amber-400 text-sm text-zinc-900">PS</span>
          Purdue Sublease
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-lg px-3 py-2 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900">
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-6 text-sm text-zinc-500">
        Demo with sample data: every listing, property, and person shown is fictional. A student project, not
        affiliated with Purdue University. Always confirm a sublease with the leasing office before paying.
      </div>
    </footer>
  );
}
