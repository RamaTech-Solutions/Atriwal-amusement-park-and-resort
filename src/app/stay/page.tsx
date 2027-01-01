import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { images, rooms } from "@/lib/content";

export const metadata = { title: "Resort" };

export default function StayPage() {
  return (
    <>
      <PageHero
        eyebrow="Resort"
        title="Stay after the park"
        text="Hospitality sample for guests who want the destination to continue into the evening. Rates remain on request."
        image={images.resort}
      />
      <section className="mx-auto max-w-6xl px-4 pt-10">
        <div className="grid overflow-hidden rounded-[32px] bg-white shadow-sm ring-1 ring-ocean/10 lg:grid-cols-2">
          <div className="relative min-h-[280px]">
            <Image src={images.resortPool} alt="Conceptual resort pool" fill className="object-cover" sizes="50vw" />
          </div>
          <div className="flex flex-col justify-center p-8">
            <p className="text-xs uppercase tracking-[0.2em] text-turquoise">Stay enquiry</p>
            <h2 className="mt-2 text-3xl">Spend the day in the park, then stay overnight</h2>
            <p className="mt-3 text-sm leading-6 text-ocean/75">
              Sample rooms and villas only. Group booking and stay + park requests can be registered without payment.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/book?type=stay" className="rounded-full bg-coral px-5 py-3 text-sm font-semibold text-white">
                Stay enquiry
              </Link>
              <Link href="/book?type=combo" className="rounded-full border border-ocean/15 px-5 py-3 text-sm font-semibold">
                Stay + park
              </Link>
              <Link href="/book?type=group" className="rounded-full border border-ocean/15 px-5 py-3 text-sm font-semibold">
                Group booking
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-2">
        {rooms.map((room) => (
          <article key={room.slug} className="overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-ocean/10">
            <div className="relative h-56">
              <Image src={room.image} alt={room.name} fill className="object-cover" sizes="50vw" />
            </div>
            <div className="p-6">
              <h2 className="text-2xl">{room.name}</h2>
              <p className="mt-2 text-sm text-ocean/75">{room.summary}</p>
              <p className="mt-2 text-sm text-turquoise">{room.occupancy}</p>
              <p className="mt-1 text-sm">{room.sampleRate}</p>
              <div className="mt-4 flex gap-3">
                <Link href={`/stay/${room.slug}`} className="rounded-full border border-turquoise px-4 py-2 text-sm">
                  View room
                </Link>
                <Link href={`/book?type=stay&room=${room.slug}`} className="rounded-full bg-ocean px-4 py-2 text-sm text-white">
                  Stay enquiry
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
