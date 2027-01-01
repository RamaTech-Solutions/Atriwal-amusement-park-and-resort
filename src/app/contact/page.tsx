import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { images } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact"
        text="Dummy phone, WhatsApp, and email for this sample. Real contacts will replace these later."
        image={images.resortPool}
      />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2">
        <div className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-ocean/10">
          <h2 className="text-2xl">Sample contacts</h2>
          <p className="mt-4">
            Phone:{" "}
            <a className="underline" href={`tel:${site.phoneTel}`}>
              {site.phoneDisplay}
            </a>
          </p>
          <p className="mt-2">
            WhatsApp:{" "}
            <a className="underline" href={site.whatsapp}>
              {site.phoneDisplay}
            </a>
          </p>
          <p className="mt-2">
            Email:{" "}
            <a className="underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
          <p className="mt-4 text-sm">{site.hours}</p>
          <p className="text-sm">{site.location}</p>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
