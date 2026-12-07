import { Gallery } from "@/components/Gallery";
import { PageHeader } from "@/components/PageHeader";
import { art } from "@/content/art";
import { photosIn } from "@/lib/photos";
import { usePageTitle } from "@/usePageTitle";

export function ArtPage() {
  usePageTitle("Art");
  return (
    <>
      <PageHeader title="Art">{art.intro || null}</PageHeader>
      <div className="mx-auto max-w-6xl px-5 md:px-10"><Gallery photos={photosIn("art")} even empty="The gallery opens soon." /></div>
    </>
  );
}
