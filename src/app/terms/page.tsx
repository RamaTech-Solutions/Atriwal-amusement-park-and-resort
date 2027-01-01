import { site } from "@/lib/site";

export const metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-4xl">Terms</h1>
      <p className="mt-4 leading-7">
        This website is a sample preview for {site.name}. Rates, hours, ride notes, and room details are placeholders.
        No ticket or room is confirmed through this preview, and no payment is collected. Conceptual visuals are labelled
        and are not photographs of the property.
      </p>
    </section>
  );
}
