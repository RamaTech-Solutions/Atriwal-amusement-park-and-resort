import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { gallery, images } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Park"
        title="Gallery"
        text="Licensed conceptual stills for the walkthrough. Real park photographs will replace these later."
        image={images.splash}
      />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <p className="mb-6 text-sm text-ocean/70">{site.conceptual}</p>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {gallery.map((item) => (
            <div key={item.src} className="relative h-44 overflow-hidden rounded-[24px] md:h-64">
              <Image src={item.src} alt={item.alt} fill className="object-cover" sizes="33vw" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
