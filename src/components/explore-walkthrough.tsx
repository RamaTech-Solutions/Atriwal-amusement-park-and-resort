"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { images, zones } from "@/lib/content";
import { site } from "@/lib/site";

const zoneImages: Record<string, string> = {
  water: images.slides,
  rides: images.carnival,
  family: images.splash,
  kids: images.kids,
  resort: images.resort,
  dining: images.dining,
};

const zoneLinks: Record<string, { href: string; label: string }> = {
  water: { href: "/rides", label: "View water attractions" },
  rides: { href: "/rides", label: "View amusement rides" },
  family: { href: "/rides", label: "View family attractions" },
  kids: { href: "/rides", label: "View children’s splash" },
  resort: { href: "/stay", label: "View resort stay" },
  dining: { href: "/dining", label: "View dining" },
};

export function ExploreWalkthrough({ initialZone }: { initialZone?: string }) {
  const start = zones.some((zone) => zone.id === initialZone) ? initialZone! : zones[0].id;
  const [active, setActive] = useState(start);
  const zone = useMemo(() => zones.find((item) => item.id === active) ?? zones[0], [active]);
  const cta = zoneLinks[zone.id];

  return (
    <div className="bg-ocean text-white">
      <div className="relative isolate min-h-[72vh] overflow-hidden">
        <Image
          src={zoneImages[zone.id] ?? images.slides}
          alt={`${zone.name} conceptual visualization`}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ocean via-ocean/35 to-ocean/10" />
        <div className="relative mx-auto flex min-h-[72vh] max-w-6xl flex-col justify-end px-4 py-10">
          <p className="text-xs uppercase tracking-[0.22em] text-sunshine">Conceptual walkthrough</p>
          <h1 className="mt-3 max-w-3xl text-4xl sm:text-6xl">Explore the Park</h1>
          <p className="mt-4 max-w-xl text-white/90">
            Move through sample zones with photography and a clear HTML map of the destination.
          </p>
          <p className="mt-3 text-xs text-white/70">{site.conceptual}</p>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[240px_1fr]">
        <nav aria-label="Park zones" className="grid gap-2">
          {zones.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item.id)}
              className={`rounded-2xl px-4 py-3 text-left text-sm ${
                active === item.id ? "bg-turquoise text-ocean" : "bg-white/10"
              }`}
            >
              {item.name}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setActive(zones[0].id)}
            className="rounded-2xl border border-white/20 px-4 py-3 text-left text-sm"
          >
            Reset view
          </button>
          <Link href="/" className="rounded-2xl border border-white/20 px-4 py-3 text-sm">
            Exit explore
          </Link>
        </nav>

        <section className="rounded-[28px] bg-white p-6 text-ocean">
          <p className="text-xs uppercase tracking-wide text-coral">Zone</p>
          <h2 className="mt-1 text-3xl">{zone.name}</h2>
          <p className="mt-3 leading-7 text-ocean/80">{zone.summary}</p>
          <div className="relative mt-5 h-56 overflow-hidden rounded-2xl">
            <Image src={zone.image} alt={zone.name} fill className="object-cover" sizes="60vw" />
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={cta.href} className="rounded-full bg-ocean px-5 py-3 text-sm font-semibold text-white">
              {cta.label}
            </Link>
            <Link href="/book" className="rounded-full bg-coral px-5 py-3 text-sm font-semibold text-white">
              Register Interest
            </Link>
          </div>
          <p className="mt-4 text-xs text-ocean/60">
            This walkthrough works on every device. Zone photography is conceptual and labelled as such.
          </p>
        </section>
      </div>
    </div>
  );
}
