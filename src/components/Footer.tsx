import Link from "next/link";
import { TOTAL_ENDPOINTS, groups } from "@/lib/catalog";
import { TOTAL_DOC_PAGES } from "@/lib/docs-data";
import { BRAND } from "@/lib/brand";

export default function Footer() {
  return (
    <footer className="border-t border-ink-200 bg-ink-50/40">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#d59b4c] to-[#c2812f] text-sm font-bold text-ink-950">
                {BRAND.mark}
              </span>
              <span className="text-[15px] font-semibold tracking-tight text-ink-900">
                {BRAND.product}
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-500">
              Documentation, SDKs et guides d’intégration — {BRAND.connector} ×{" "}
              {BRAND.partner}. Hôtels, vols, voyages & Omra.
            </p>
            <p className="mt-3 text-[12.5px] leading-relaxed text-ink-500">
              {BRAND.address}
              <br />
              <a href={BRAND.phoneHref} className="hover:text-amber-800">
                {BRAND.phone}
              </a>
              {" · "}
              <a href={BRAND.emailHref} className="hover:text-amber-800">
                {BRAND.email}
              </a>
            </p>
            <p className="mt-4 font-mono text-[11px] text-ink-400">
              {TOTAL_DOC_PAGES} pages · {TOTAL_ENDPOINTS} endpoints · {groups.length} groupes API
            </p>
          </div>

          <FooterCol
            title="Produits"
            links={[
              { label: "Hotel API", href: "/docs/search" },
              { label: "Flights API", href: "/docs/flights" },
              { label: "Experiences API", href: "/docs/experiences" },
              { label: "Contenu hôtel", href: "/guides/hotel-content" },
            ]}
          />
          <FooterCol
            title="Ressources"
            links={[
              { label: "Documentation", href: "/doc" },
              { label: "Référence API", href: "/docs" },
              { label: "SDKs", href: "/sdks" },
              { label: "Téléchargements", href: "/downloads" },
              { label: "Recettes code", href: "/guides/recipes" },
            ]}
          />
          <FooterCol
            title="Liens"
            links={[
              { label: "Desk agence", href: BRAND.dashboard },
              { label: "alyatrip.com", href: BRAND.web },
              { label: "HotelDZ Tech", href: BRAND.hoteldz },
              { label: "GitHub docs", href: BRAND.github },
              { label: "GitHub booking", href: BRAND.githubBooking },
              { label: "Postman", href: "/downloads" },
            ]}
            external
          />
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-ink-200 pt-6 text-[12px] text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {BRAND.legal} · Docs {BRAND.productShort} × {BRAND.partner}
          </p>
          <p className="font-mono">{BRAND.apiHostLabel}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
  external,
}: {
  title: string;
  links: { label: string; href: string }[];
  external?: boolean;
}) {
  return (
    <div>
      <h3 className="text-[13px] font-semibold text-ink-900">{title}</h3>
      <ul className="mt-3 flex flex-col gap-2">
        {links.map((l) => (
          <li key={l.label}>
            {external || l.href.startsWith("http") ? (
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noreferrer" : undefined}
                className="text-sm text-ink-500 transition hover:text-amber-800"
              >
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className="text-sm text-ink-500 transition hover:text-amber-800">
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
