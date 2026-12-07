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
      <div className="px-5 md:px-10"><Gallery photos={photosIn("art")} empty="The gallery opens soon." /></div>
    </>
  );
}
