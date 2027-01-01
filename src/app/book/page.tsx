import { Suspense } from "react";
import { BookingForm } from "@/components/booking-form";
import { PageHero } from "@/components/page-hero";
import { images } from "@/lib/content";

export const metadata = { title: "Register Interest" };

export default function BookPage() {
  return (
    <>
      <PageHero
        eyebrow="Plan"
        title="Register Interest"
        text="Opening is unconfirmed. Register for a future day visit, stay, combo, or group enquiry. This sample stores nothing and takes no payment."
        image={images.hero}
      />
      <section className="mx-auto max-w-3xl px-4 py-12">
        <Suspense fallback={<p>Loading registration form…</p>}>
          <BookingForm />
        </Suspense>
      </section>
    </>
  );
}
