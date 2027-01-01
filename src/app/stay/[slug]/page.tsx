import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { rooms } from "@/lib/content";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const room = rooms.find((item) => item.slug === slug);
  return { title: room?.name ?? "Room" };
}

export default async function RoomPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const room = rooms.find((item) => item.slug === slug);
  if (!room) notFound();

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-xs uppercase tracking-wide text-coral">Sample room</p>
      <h1 className="mt-2 text-5xl">{room.name}</h1>
      <p className="mt-3 max-w-2xl text-ocean/80">{room.summary}</p>
      <p className="mt-3 text-xs text-ocean/60">{site.conceptual}</p>
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {room.gallery.map((src) => (
          <div key={src} className="relative h-52 overflow-hidden rounded-[28px]">
            <Image src={src} alt={room.name} fill className="object-cover" sizes="33vw" />
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-ocean/10">
          <p>{room.occupancy}</p>
          <p className="mt-2 text-turquoise">{room.sampleRate}</p>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-sm">
            {room.amenities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-[28px] bg-ocean p-6 text-white">
          <h2 className="text-3xl">Plan this stay</h2>
          <p className="mt-2 text-ivory/80">Send a sample stay enquiry or a stay with park planning. Rates stay on request.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={`/book?type=stay&room=${room.slug}`} className="rounded-full bg-sunshine px-4 py-2 text-sm font-semibold text-ocean">
              Stay enquiry
            </Link>
            <Link href={`/book?type=combo&room=${room.slug}`} className="rounded-full border border-white/40 px-4 py-2 text-sm">
              Stay + park
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
