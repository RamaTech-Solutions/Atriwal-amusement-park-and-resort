import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = { title: "Present" };

const steps = [
  {
    n: "01",
    title: "Home",
    href: "/",
    text: "Cinematic first impression, Register Interest, and destination story.",
    image: images.hero,
  },
  {
    n: "02",
    title: "Explore",
    href: "/explore",
    text: "Zone walkthrough with conceptual photography and an HTML map.",
    image: images.explore,
  },
  {
    n: "03",
    title: "Attraction",
    href: "/rides/monsoon-spiral",
    text: "Sample attraction detail without invented height or safety claims.",
    image: images.slides,
  },
  {
    n: "04",
    title: "Resort",
    href: "/stay",
    text: "Hospitality journey with stay enquiry and group booking.",
    image: images.resort,
  },
  {
    n: "05",
    title: "Register",
    href: "/book",
    text: "Short accessible form. Demo confirmation stays on screen.",
    image: images.dining,
  },
];

export default function PresentPage() {
  return (
    <>
      <section className="bg-ocean px-4 py-16 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.22em] text-sunshine">Guided demo</p>
          <h1 className="mt-3 text-5xl">Present the destination</h1>
          <p className="mt-4 max-w-2xl text-white/85">
            Follow Home → Explore → Attraction → Resort → Register. {site.sampleNote}. {site.conceptual}
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-12">
        {steps.map((step) => (
          <Link
            key={step.n}
            href={step.href}
            className="grid overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-ocean/10 md:grid-cols-[280px_1fr]"
          >
            <div className="relative min-h-[180px]">
              <Image src={step.image} alt="" fill className="object-cover" sizes="280px" />
            </div>
            <div className="p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-turquoise">{step.n}</p>
              <h2 className="mt-2 text-3xl">{step.title}</h2>
              <p className="mt-2 text-sm text-ocean/75">{step.text}</p>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
