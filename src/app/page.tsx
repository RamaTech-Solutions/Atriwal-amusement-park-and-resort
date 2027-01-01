import Image from "next/image";
import Link from "next/link";
import { FaqList } from "@/components/faq-list";
import { dining, events, gallery, images, rides, rooms, safety, tickets, zones } from "@/lib/content";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="relative isolate min-h-[92vh] overflow-hidden bg-ocean">
        <Image
          src={images.hero}
          alt="Conceptual water park and resort visualization"
          fill
          priority
          className="hidden object-cover sm:block"
          sizes="100vw"
        />
        <Image
          src={images.heroMobile}
          alt="Conceptual water park visualization"
          fill
          priority
          className="object-cover sm:hidden"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ocean via-ocean/35 to-transparent" />
        <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-end px-4 py-16 text-white">
          <p className="text-xs uppercase tracking-[0.24em] text-sunshine">{site.location}</p>
          <h1 className="mt-4 max-w-4xl text-5xl leading-tight sm:text-7xl">Where Adventure Meets Escape.</h1>
          <p className="mt-5 max-w-xl text-lg text-white/90">
            Discover a world of thrilling rides, refreshing escapes and unforgettable moments.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/explore" className="rounded-full bg-coral px-6 py-3 font-semibold text-white">
              Explore the Park
            </Link>
            <Link href="/visit" className="rounded-full bg-sunshine px-6 py-3 font-semibold text-ocean">
              Plan Your Visit
            </Link>
            <Link href="/book" className="rounded-full border border-white/50 px-6 py-3">
              Register Interest
            </Link>
          </div>
          <p className="mt-6 text-xs text-white/70">{site.conceptual}</p>
        </div>
      </section>

      <section className="bg-sunshine px-4 py-4 text-center text-ocean">
        <p className="font-display text-xl">{site.openingSoon}</p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-turquoise">Conceptual zones</p>
        <h2 className="mt-2 text-4xl">A destination, not a single ride</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {zones.map((zone) => (
            <Link key={zone.id} href={zone.href} className="group overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-ocean/10">
              <div className="relative h-52">
                <Image src={zone.image} alt={zone.name} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="33vw" />
              </div>
              <div className="p-5">
                <h3 className="text-2xl">{zone.name}</h3>
                <p className="mt-2 text-sm text-ocean/75">{zone.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-ocean py-16 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-4xl">Attractions</h2>
            <Link href="/rides" className="text-sm text-sunshine underline">
              View all
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {rides.slice(0, 3).map((ride) => (
              <Link key={ride.slug} href={`/rides/${ride.slug}`} className="overflow-hidden rounded-[28px] bg-white/5">
                <div className="relative h-56">
                  <Image src={ride.image} alt={ride.name} fill className="object-cover" sizes="33vw" />
                </div>
                <div className="p-5">
                  <p className="text-xs uppercase tracking-wide text-sunshine">{ride.category}</p>
                  <h3 className="mt-1 text-2xl">{ride.name}</h3>
                  <p className="mt-2 text-sm text-white/75">{ride.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-2">
        <div className="relative min-h-[360px] overflow-hidden rounded-[32px]">
          <Image src={images.resort} alt="Conceptual resort stay" fill className="object-cover" sizes="50vw" />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-xs uppercase tracking-[0.2em] text-turquoise">Resort</p>
          <h2 className="mt-2 text-4xl">Stay after the park day</h2>
          <p className="mt-4 leading-7 text-ocean/80">
            Sample rooms and villas for guests who want the destination to continue into the evening. Rates remain on request.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/stay" className="rounded-full bg-ocean px-5 py-3 text-sm font-semibold text-white">
              Resort experience
            </Link>
            <Link href="/book?type=stay" className="rounded-full border border-ocean/20 px-5 py-3 text-sm font-semibold">
              Stay enquiry
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-4xl">Register interest</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tickets.map((ticket) => (
            <article key={ticket.name} className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-ocean/10">
              <h3 className="text-2xl">{ticket.name}</h3>
              <p className="mt-3 text-turquoise">{ticket.price}</p>
              <p className="mt-2 text-sm text-ocean/75">{ticket.detail}</p>
            </article>
          ))}
        </div>
        <Link href="/book" className="mt-6 inline-flex rounded-full bg-coral px-5 py-3 text-sm font-semibold text-white">
          Register Interest
        </Link>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-3">
        {dining.map((item) => (
          <article key={item.name} className="overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-ocean/10">
            <div className="relative h-44">
              <Image src={item.image} alt={item.name} fill className="object-cover" sizes="33vw" />
            </div>
            <div className="p-5">
              <p className="text-xs uppercase tracking-wide text-coral">{item.kind}</p>
              <h3 className="mt-1 text-2xl">{item.name}</h3>
              <p className="mt-2 text-sm text-ocean/75">{item.summary}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-4xl">Groups and celebrations</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {events.map((item) => (
            <article key={item.name} className="rounded-[28px] bg-white p-5 shadow-sm ring-1 ring-ocean/10">
              <h3 className="text-2xl">{item.name}</h3>
              <p className="mt-2 text-sm text-ocean/75">{item.summary}</p>
            </article>
          ))}
        </div>
        <Link href="/events" className="mt-5 inline-flex text-sm font-semibold text-turquoise underline">
          Plan a group visit
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-4xl">Guest care</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {safety.map((item) => (
            <div key={item.title} className="rounded-[28px] bg-ocean p-5 text-white">
              <h3 className="text-xl text-sunshine">{item.title}</h3>
              <p className="mt-2 text-sm text-ivory/80">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex items-end justify-between">
          <h2 className="text-4xl">Gallery</h2>
          <Link href="/gallery" className="text-sm text-turquoise underline">
            Open gallery
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {gallery.slice(0, 8).map((item) => (
            <div key={item.src} className="relative h-36 overflow-hidden rounded-2xl md:h-44">
              <Image src={item.src} alt={item.alt} fill className="object-cover" sizes="25vw" />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-6 text-4xl">Questions</h2>
        <FaqList limit={4} />
        <p className="mt-6 text-sm text-ocean/70">{rooms.length} sample stay types are listed for design review only.</p>
      </section>
    </>
  );
}
