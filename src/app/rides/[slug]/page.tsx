import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { rides } from "@/lib/content";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return rides.map((ride) => ({ slug: ride.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ride = rides.find((item) => item.slug === slug);
  return { title: ride?.name ?? "Attraction" };
}

export default async function RideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ride = rides.find((item) => item.slug === slug);
  if (!ride) notFound();

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-xs uppercase tracking-[0.2em] text-coral">Sample attraction</p>
      <h1 className="mt-2 text-5xl">{ride.name}</h1>
      <p className="mt-4 max-w-2xl leading-7 text-ocean/80">{ride.summary}</p>
      <div className="relative mt-8 min-h-[360px] overflow-hidden rounded-[32px]">
        <Image src={ride.image} alt={ride.name} fill className="object-cover" sizes="100vw" priority />
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-ocean/10">
          <p className="text-xs uppercase tracking-wide text-turquoise">Category</p>
          <p className="mt-1 capitalize">{ride.category}</p>
          <p className="mt-4 text-xs uppercase tracking-wide text-turquoise">Sample thrill</p>
          <p className="mt-1">{ride.thrill}</p>
          <p className="mt-4 text-sm">{ride.requirements}</p>
          <p className="mt-4 text-xs text-ocean/60">{site.conceptual}</p>
        </div>
        <div className="rounded-[28px] bg-ocean p-6 text-white">
          <h2 className="text-3xl">Plan this visit</h2>
          <p className="mt-3 text-ivory/80">
            Register interest for a future visit. Rates and opening date remain to be confirmed.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/book" className="rounded-full bg-coral px-5 py-3 text-sm font-semibold text-white">
              Register Interest
            </Link>
            <Link href="/explore" className="rounded-full border border-white/40 px-5 py-3 text-sm">
              Explore the Park
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
