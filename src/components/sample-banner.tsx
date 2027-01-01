import { site } from "@/lib/site";

export function SampleBanner() {
  return (
    <div className="bg-ocean px-4 py-2 text-center text-xs tracking-wide text-ivory sm:text-sm">
      Sample preview. Rates and contact are placeholders. {site.openingSoon}
    </div>
  );
}
