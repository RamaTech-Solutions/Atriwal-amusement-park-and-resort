"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { rides, type RideCategory } from "@/lib/content";

const filters: { id: "all" | RideCategory; label: string }[] = [
  { id: "all", label: "All attractions" },
  { id: "thrill", label: "Water thrill" },
  { id: "dry", label: "Dry rides" },
  { id: "family", label: "Family" },
  { id: "kids", label: "Kids" },
  { id: "pools", label: "Pools" },
];

export function RideCatalog() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const visible = useMemo(
    () => (filter === "all" ? rides : rides.filter((ride) => ride.category === filter)),
    [filter],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              filter === item.id ? "bg-coral text-white" : "bg-white text-ocean ring-1 ring-ocean/10"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((ride) => (
          <article key={ride.slug} className="overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-ocean/10">
            <div className="relative h-52">
              <Image src={ride.image} alt={ride.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
            </div>
            <div className="p-5">
              <p className="text-xs uppercase tracking-wide text-coral">Sample · {ride.category}</p>
              <h2 className="mt-1 text-2xl">{ride.name}</h2>
              <p className="mt-2 text-sm text-ocean/75">{ride.summary}</p>
              <p className="mt-3 text-xs text-ocean/60">{ride.requirements}</p>
              <Link href={`/rides/${ride.slug}`} className="mt-4 inline-flex text-sm font-semibold text-turquoise underline">
                View attraction
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
