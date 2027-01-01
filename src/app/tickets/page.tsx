import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { images, tickets } from "@/lib/content";

export const metadata = { title: "Tickets" };

export default function TicketsPage() {
  return (
    <>
      <PageHero
        eyebrow="Plan"
        title="Register for a visit"
        text="Opening is unconfirmed, so this preview collects interest. Rates stay on request until the park publishes them."
        image={images.slides}
      />
      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-12 sm:grid-cols-2">
        {tickets.map((ticket) => (
          <article key={ticket.name} className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-ocean/10">
            <p className="text-xs uppercase tracking-wide text-coral">To be confirmed</p>
            <h2 className="mt-1 text-2xl">{ticket.name}</h2>
            <p className="mt-2 font-display text-3xl text-turquoise">{ticket.price}</p>
            <p className="mt-2 text-sm text-ocean/75">{ticket.detail}</p>
            <Link
              href={ticket.name === "Stay + park" ? "/book?type=combo" : "/book?type=day"}
              className="mt-5 inline-flex rounded-full bg-coral px-4 py-2 text-sm font-semibold text-white"
            >
              Register Interest
            </Link>
          </article>
        ))}
      </section>
    </>
  );
}
