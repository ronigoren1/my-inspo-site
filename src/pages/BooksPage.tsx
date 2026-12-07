// The Books page. The books are listed in src/content/books.ts.
import { PageHeader } from "@/components/PageHeader";
import { Picture } from "@/components/Picture";
import { books } from "@/content/books";
import { photosIn } from "@/lib/photos";
import { usePageTitle } from "@/usePageTitle";

export function BooksPage() {
  usePageTitle("Books");
  const photos = photosIn("books").slice(0, 2);

  return (
    <>
      <PageHeader title="Books">{books.intro || null}</PageHeader>

      {photos.length > 0 && (
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 px-5 md:gap-6 md:px-10">
          {photos.map((p, i) => (
            <Picture key={p.file} photo={p} className={`aspect-[4/5] ${i === 1 ? "mt-12 md:mt-20" : ""}`} />
          ))}
        </div>
      )}

      {/* the favourites, numbered like the contents page of a book */}
      <section className="mx-auto mt-24 max-w-4xl px-5 md:mt-32">
        <h2 className="caps border-b border-ink pb-4 text-center">My recommendations</h2>
        <ol>
          {books.favourites.map((b, i) => (
            <li key={b.title + b.by} className="grid grid-cols-[3rem_1fr] items-baseline gap-x-4 border-b border-line py-6 md:grid-cols-[4rem_1fr_auto] md:gap-x-8">
              <span className="caps text-cherry">No. {i + 1}</span>
              <div>
                <p className="font-display text-[clamp(1.7rem,3.6vw,2.6rem)] italic leading-tight">{b.title}</p>
                {b.note && <p className="mt-2 italic-serif text-xl text-soft">{b.note}</p>}
              </div>
              <span className="caps col-start-2 mt-2 text-soft md:col-start-3 md:mt-0 md:text-right">{b.by}</span>
            </li>
          ))}
        </ol>
      </section>

      {books.readingList.length > 0 && (
        <section className="mx-auto mt-28 max-w-3xl px-5 text-center">
          <p className="caps text-soft">On my nightstand next</p>
          <div className="mt-8 space-y-4">
            {books.readingList.map((b) => (
              <p key={b.title} className="font-display text-3xl italic md:text-4xl">
                {b.title} <span className="caps not-italic align-middle text-soft">{b.by}</span>
              </p>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
