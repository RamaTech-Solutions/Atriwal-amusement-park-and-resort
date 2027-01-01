import Image from "next/image";
import { site } from "@/lib/site";

export function PageHero({
  title,
  text,
  image,
  eyebrow = "Sample preview",
}: {
  title: string;
  text: string;
  image: string;
  eyebrow?: string;
}) {
  return (
    <section className="relative isolate min-h-[380px] overflow-hidden bg-ocean">
      <Image src={image} alt="" fill className="object-cover" sizes="100vw" priority />
      <div className="absolute inset-0 bg-ocean/50" />
      <div className="relative mx-auto flex min-h-[380px] max-w-6xl flex-col justify-end px-4 py-14 text-white">
        <p className="text-xs uppercase tracking-[0.22em] text-sunshine">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl sm:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base text-white/90">{text}</p>
        <p className="mt-4 text-xs text-white/70">{site.conceptual}</p>
      </div>
    </section>
  );
}
