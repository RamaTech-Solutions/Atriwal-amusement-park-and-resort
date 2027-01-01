import Link from "next/link";
import { Suspense } from "react";

export const metadata = { title: "Thank you" };

async function ThankYouContent({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; name?: string }>;
}) {
  const params = await searchParams;
  const name = params.name?.trim() || "Guest";
  const type =
    params.type === "stay"
      ? "stay enquiry"
      : params.type === "combo"
        ? "stay + park"
        : params.type === "group"
          ? "group booking"
          : "registration of interest";

  return (
    <section className="mx-auto max-w-2xl px-4 py-16 text-center">
      <p className="text-xs uppercase tracking-wide text-coral">Sample confirmation</p>
      <h1 className="mt-3 text-4xl">Thank you, {name}</h1>
      <p className="mt-4 leading-7">
        Your sample {type} is on screen only. This preview does not send a request to the park and does not take payment.
        After launch, the team will call back on the number you share.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="rounded-full bg-coral px-5 py-3 text-sm font-semibold text-white">
          Back to home
        </Link>
        <Link href="/book" className="rounded-full border border-turquoise px-5 py-3 text-sm">
          New sample request
        </Link>
      </div>
    </section>
  );
}

export default function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; name?: string }>;
}) {
  return (
    <Suspense fallback={<p className="px-4 py-16 text-center">Loading confirmation…</p>}>
      <ThankYouContent searchParams={searchParams} />
    </Suspense>
  );
}
