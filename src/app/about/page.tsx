import { PageHero } from "@/components/page-hero";
import { images } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Destination"
        title="About Atriwal"
        text="A sample story page for Atriwal Amusement Park and Resort. Final history and facts will come from the owner."
        image={images.resort}
      />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2">
        <div>
          <h2 className="text-3xl">Adventure first, stay if you like</h2>
          <p className="mt-4 leading-7">
            {site.name} is planned as a family destination in {site.location}: water rides, dry amusement, dining,
            celebrations, and rooms for guests who want to stay overnight.
          </p>
          <p className="mt-4 leading-7">
            This sample site shows the walkthrough only. Ride lists, room inventory, and operating claims will be replaced
            with confirmed details before launch. {site.openingSoon}
          </p>
        </div>
        <div className="grid gap-4">
          <div className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-ocean/10">
            <h3 className="text-2xl">Vision</h3>
            <p className="mt-2 text-sm leading-6">
              Sample vision: a trusted Indore destination where families can play, eat, and rest in one place.
            </p>
          </div>
          <div className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-ocean/10">
            <h3 className="text-2xl">Mission</h3>
            <p className="mt-2 text-sm leading-6">
              Sample mission: a clean, welcoming park and resort, with clear registration for day visits and stays.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
