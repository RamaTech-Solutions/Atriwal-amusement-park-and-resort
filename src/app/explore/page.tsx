import { Suspense } from "react";
import { ExploreWalkthrough } from "@/components/explore-walkthrough";

export const metadata = { title: "Explore the Park" };

async function ExploreContent({
  searchParams,
}: {
  searchParams: Promise<{ zone?: string }>;
}) {
  const params = await searchParams;
  return <ExploreWalkthrough initialZone={params.zone} />;
}

export default function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ zone?: string }>;
}) {
  return (
    <Suspense fallback={<p className="px-4 py-16 text-center">Loading the park walkthrough…</p>}>
      <ExploreContent searchParams={searchParams} />
    </Suspense>
  );
}
