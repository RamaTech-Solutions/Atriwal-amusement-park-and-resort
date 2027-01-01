import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { events, images } from "@/lib/content";

export const metadata = { title: "Events" };

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Groups"
        title="Groups and celebrations"
        text="Sample pages for birthdays, school picnics, college days, and corporate park days. Packages stay on request."
        image={images.event}
      />
      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-12 sm:grid-cols-2">
        {events.map((item) => (
          <article key={item.name} className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-ocean/10">
            <h2 className="text-2xl">{item.name}</h2>
            <p className="mt-2 text-sm text-ocean/75">{item.summary}</p>
          </article>
        ))}
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="rounded-[32px] bg-ocean p-8 text-white">
          <h2 className="text-3xl">Send a group enquiry</h2>
          <p className="mt-2 text-ivory/80">Share headcount on the register page. This preview does not send email yet.</p>
          <Link href="/book?type=group" className="mt-5 inline-flex rounded-full bg-sunshine px-5 py-3 text-sm font-semibold text-ocean">
            Group booking
          </Link>
        </div>
      </section>
    </>
  );
}
