import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { images } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = { title: "Visit" };

export default function VisitPage() {
  return (
    <>
      <PageHero
        eyebrow="Plan"
        title="Plan your visit"
        text="Sample visit information for Indore. Exact address and map pin will be added after confirmation."
        image={images.pool}
      />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-2">
        <div className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-ocean/10">
          <p className="text-sm text-coral">{site.openingSoon}</p>
          <h2 className="mt-4 text-2xl">Sample timings</h2>
          <p className="mt-3">{site.hours}</p>
          <p className="mt-2 text-sm">Ticket counter sample note: times to be confirmed by the park.</p>
          <h3 className="mt-6 text-xl">How to reach</h3>
          <p className="mt-2 text-sm leading-6">
            Sample location: {site.location}. Guests can arrive by car or bus. Parking notes will be confirmed by the park.
          </p>
          <Link href="/book" className="mt-6 inline-flex rounded-full bg-coral px-5 py-3 text-sm font-semibold text-white">
            Register Interest
          </Link>
        </div>
        <div className="flex min-h-[280px] items-center justify-center rounded-[28px] bg-sand p-6 text-center">
          <div>
            <p className="font-display text-2xl">Map placeholder</p>
            <p className="mt-2 text-sm">A live map will be added when the confirmed address is shared.</p>
          </div>
        </div>
      </section>
    </>
  );
}
