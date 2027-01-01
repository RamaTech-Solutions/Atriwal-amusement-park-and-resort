import Link from "next/link";
import { navGroups, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-ocean text-ivory">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-1">
          <p className="font-display text-3xl text-white">{site.shortName}</p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-turquoise">{site.wordmarkLine}</p>
          <p className="mt-3 text-sm text-ivory/80">{site.location}</p>
          <p className="mt-1 text-sm text-ivory/70">{site.sampleNote}</p>
        </div>
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="text-sm font-semibold text-sunshine">{group.label}</p>
            <div className="mt-3 grid gap-2 text-sm">
              {group.items.map((item) => (
                <Link key={item.href} href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-[11px] text-ivory/70">
        © 2027 {site.name}. Sample preview. Conceptual visuals only.{" "}
        <a href={site.ramatechUrl} className="underline-offset-2 hover:underline">
          Powered by Ramatech Innovation
        </a>
        {" · "}
        <Link href="/privacy" className="hover:underline">
          Privacy
        </Link>
        {" · "}
        <Link href="/terms" className="hover:underline">
          Terms
        </Link>
        {" · "}
        <Link href="/present" className="hover:underline">
          Present
        </Link>
      </div>
    </footer>
  );
}
