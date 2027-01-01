import { site } from "@/lib/site";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-4xl">Privacy</h1>
      <p className="mt-4 leading-7">
        This sample preview does not store booking or contact form data on a server. Dummy contact details belong to the
        design review only. A full privacy notice will be published with the live {site.name} website.
      </p>
    </section>
  );
}
