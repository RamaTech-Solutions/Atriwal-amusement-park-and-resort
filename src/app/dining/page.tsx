import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { dining, images } from "@/lib/content";

export const metadata = { title: "Dining" };

export default function DiningPage() {
  return (
    <>
      <PageHero
        eyebrow="Hospitality"
        title="Dining by the water"
        text="Sample food outlets for park guests and resort stays. Menus and hours will be added after confirmation."
        image={images.dining}
      />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-3">
        {dining.map((item) => (
          <article key={item.name} className="overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-ocean/10">
            <div className="relative h-48">
              <Image src={item.image} alt={item.name} fill className="object-cover" sizes="33vw" />
            </div>
            <div className="p-5">
              <p className="text-xs uppercase tracking-wide text-coral">{item.kind}</p>
              <h2 className="mt-1 text-2xl">{item.name}</h2>
              <p className="mt-2 text-sm text-ocean/75">{item.summary}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
