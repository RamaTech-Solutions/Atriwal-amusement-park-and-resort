import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { RideCatalog } from "@/components/ride-catalog";
import { images } from "@/lib/content";

export const metadata = { title: "Rides" };

export default function RidesPage() {
  return (
    <>
      <PageHero
        eyebrow="Attractions"
        title="Rides and attractions"
        text="Sample names for the design review. Visitor requirements, height limits, and operating rules stay unpublished until the park confirms them."
        image={images.slides}
      />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <p className="max-w-2xl text-sm text-ocean/75">
            Photography-led sample catalogue. These images are conceptual and licensed stills, not photographs of the property.
          </p>
          <Link href="/book" className="rounded-full bg-coral px-5 py-3 text-sm font-semibold text-white">
            Register Interest
          </Link>
        </div>
        <RideCatalog />
      </section>
    </>
  );
}
