"use client";

import Link from "next/link";
import {
  Building2,
  Github,
  Plane,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import {
  AIRLINES,
  BRAND,
  DEV_ACCOUNTS,
  FLIGHT_GDS,
  HOTEL_PARTNERS,
  airlineLogoUrl,
} from "@/lib/brand";

const ICONS = {
  terminal: Terminal,
  shield: ShieldCheck,
  github: Github,
  building: Building2,
} as const;

export default function PartnersShowcase() {
  return (
    <section className="partners-showcase border-b border-ink-200 bg-ink-50/50">
      <div className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="partners-kicker">Écosystème · {BRAND.product} × {BRAND.partner}</p>
          <h2 className="mt-3 text-[28px] font-bold tracking-tight text-ink-950 sm:text-[34px]">
            Partenaires hôteliers, GDS & compagnies
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-500">
            Inventaire live, comptes API sandbox / production, et connecteurs
            pour agences — Constantine · {BRAND.phone}
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DEV_ACCOUNTS.map((account, index) => {
            const Icon = ICONS[account.icon as keyof typeof ICONS] ?? Terminal;
            const external = account.href.startsWith("http");
            const Comp = external ? "a" : Link;
            const extra = external
              ? { href: account.href, target: "_blank", rel: "noreferrer" }
              : { href: account.href };
            return (
              <Comp
                key={account.id}
                {...(extra as { href: string })}
                className="partners-card partners-card-account"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <span className="partners-card-icon">
                  <Icon className="h-4 w-4" />
                </span>
                <strong>{account.title}</strong>
                <span>{account.body}</span>
              </Comp>
            );
          })}
        </div>

        <div className="partners-block" style={{ animationDelay: "120ms" }}>
          <div className="partners-block-head">
            <Building2 className="h-4 w-4" />
            <h3>Partenaires hôteliers & OTAs</h3>
          </div>
          <div className="partners-chip-row">
            {HOTEL_PARTNERS.map((p) => (
              <span key={p.name} className={`brand-chip is-${p.tone}`} title={p.name}>
                <strong>{p.mark}</strong>
                <em>{p.name}</em>
              </span>
            ))}
          </div>
        </div>

        <div className="partners-block" style={{ animationDelay: "200ms" }}>
          <div className="partners-block-head">
            <Plane className="h-4 w-4" />
            <h3>GDS aériens · Amadeus · Sabre · Travelport</h3>
          </div>
          <div className="partners-chip-row">
            {FLIGHT_GDS.map((p) => (
              <span key={p.name} className={`brand-chip is-${p.tone}`} title={p.name}>
                <strong>{p.mark}</strong>
                <em>{p.name}</em>
              </span>
            ))}
          </div>
          <div className="partners-airline-row">
            {AIRLINES.map((a) => (
              <span key={a.code} className="airline-chip" title={a.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={airlineLogoUrl(a.code)}
                  alt={a.name}
                  width={36}
                  height={36}
                  loading="lazy"
                  onError={(event) => {
                    const parent = event.currentTarget.parentElement;
                    if (parent) parent.dataset.fallback = a.code;
                    event.currentTarget.remove();
                  }}
                />
                <em>{a.code}</em>
              </span>
            ))}
          </div>
        </div>

        <div className="partners-agency">
          <div>
            <strong>{BRAND.legal}</strong>
            <p>{BRAND.address}</p>
            <p>
              <a href={BRAND.phoneHref}>{BRAND.phone}</a>
              {" · "}
              <a href={BRAND.emailHref}>{BRAND.email}</a>
            </p>
          </div>
          <div className="partners-agency-links">
            <a href={BRAND.github} target="_blank" rel="noreferrer">
              GitHub docs
            </a>
            <a href={BRAND.githubBooking} target="_blank" rel="noreferrer">
              GitHub booking
            </a>
            <a href={BRAND.hoteldz} target="_blank" rel="noreferrer">
              HotelDZ Tech
            </a>
            <a href={BRAND.web} target="_blank" rel="noreferrer">
              alyatrip.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
