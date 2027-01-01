import { FaqList } from "@/components/faq-list";
import { PageHero } from "@/components/page-hero";
import { images } from "@/lib/content";

export const metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Plan"
        title="Frequently asked"
        text="Sample answers for park opening, rides, registration, stay, food, facilities, and dress."
        image={images.kids}
      />
      <section className="mx-auto max-w-3xl px-4 py-12">
        <FaqList />
      </section>
    </>
  );
}
