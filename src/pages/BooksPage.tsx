// The Books page: a little library. Click a cover to read about the book.
// The books and their texts are in src/content/books.ts; covers in the folder books/covers.
import { useEffect, useState } from "react";
import { Gallery } from "@/components/Gallery";
import { PageHeader } from "@/components/PageHeader";
import { Picture } from "@/components/Picture";
import { books, type Book } from "@/content/books";
import { findPhoto, photosIn } from "@/lib/photos";
import { usePageTitle } from "@/usePageTitle";

/** A book cover: the real cover if there is one, otherwise an elegant cloth-bound cover. */
function Cover({ book, large }: { book: Book; large?: boolean }) {
  const photo = findPhoto("books/covers", book.cover);
  if (photo) {
    return <img src={large ? photo.full : photo.thumb} alt={`${book.title} cover`} className="aspect-[2/3] w-full object-cover shadow-[0_10px_30px_-12px_rgba(23,20,18,0.45)]" />;
  }
  return (
    <div className="flex aspect-[2/3] w-full flex-col items-center justify-between bg-ink p-[8%] text-center text-paper shadow-[0_10px_30px_-12px_rgba(23,20,18,0.45)]">
      <div className="flex h-full w-full flex-col items-center justify-between border border-paper/30 px-2 py-[12%]">
        <span className="caps text-[0.55rem] text-paper/70">{book.by}</span>
        <span className={`font-display italic leading-tight ${large ? "text-4xl" : "text-[clamp(1rem,1.6vw,1.35rem)]"}`}>{book.title}</span>
        <span className="h-px w-8 bg-cherry" />
      </div>
    </div>
  );
}

function Shelf({ list, onOpen, small }: { list: Book[]; onOpen: (b: Book) => void; small?: boolean }) {
  return (
    <ul className={`grid gap-x-6 gap-y-14 ${small ? "grid-cols-3 md:mx-auto md:max-w-3xl" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"}`}>
      {list.map((b) => (
        <li key={b.title}>
          <button type="button" onClick={() => onOpen(b)} className="group block w-full text-left" aria-label={`Read about ${b.title}`}>
            <div className="transition-transform duration-500 group-hover:-translate-y-2">
              <Cover book={b} />
            </div>
            <p className="mt-4 font-display text-lg italic leading-snug group-hover:text-cherry">{b.title}</p>
            <p className="caps mt-1 text-[0.62rem] text-soft">{b.by}</p>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function BooksPage() {
  usePageTitle("Books");
  const allPhotos = photosIn("books");
  const photos = allPhotos.slice(0, 2);
  const places = allPhotos.slice(2);
  const [open, setOpen] = useState<Book | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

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

      <section className="mx-auto mt-24 max-w-6xl px-5 md:mt-32 md:px-10">
        <h2 className="caps border-b border-ink pb-4 text-center">My library</h2>
        <p className="mt-4 text-center italic-serif text-lg text-soft">click a book to read more</p>
        <div className="mt-12"><Shelf list={books.library} onOpen={setOpen} /></div>
      </section>

      {books.currentlyReading.length > 0 && (
        <section className="mx-auto mt-28 max-w-6xl px-5 md:px-10">
          <h2 className="caps border-b border-ink pb-4 text-center">Currently reading</h2>
          <div className="mt-12"><Shelf list={books.currentlyReading} onOpen={setOpen} small /></div>
        </section>
      )}

      {books.nightstand.length > 0 && (
        <section className="mx-auto mt-28 max-w-6xl px-5 md:px-10">
          <h2 className="caps border-b border-line pb-4 text-center text-soft">On my nightstand next</h2>
          <div className="mt-12"><Shelf list={books.nightstand} onOpen={setOpen} small /></div>
        </section>
      )}

      {places.length > 0 && (
        <section className="mx-auto mt-28 max-w-6xl px-5 md:px-10">
          <h2 className="caps border-b border-line pb-4 text-center text-soft">Bookshops &amp; libraries</h2>
          <div className="mt-12"><Gallery photos={places} even /></div>
        </section>
      )}

      {/* the card that opens when you click a book */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm md:p-10" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={open.title}>
          <div className="reveal relative grid max-h-full w-full max-w-4xl gap-8 overflow-y-auto bg-paper p-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12 md:p-12" onClick={(e) => e.stopPropagation()}>
            <div className="mx-auto w-1/2 md:w-full"><Cover book={open} large /></div>
            <div className="flex flex-col justify-center">
              <p className="caps text-soft">First published {open.year}</p>
              <h3 className="mt-4 text-[clamp(2.2rem,4.5vw,3.8rem)] italic leading-[1.02]">{open.title}</h3>
              <p className="caps mt-4 text-soft">{open.by}</p>
              <p className="mt-8 font-serif text-xl leading-relaxed">{open.about}</p>
              {open.why && (
                <div className="mt-8 border-t border-line pt-6">
                  <p className="caps text-cherry">Why I love it</p>
                  <p className="mt-3 italic-serif text-2xl leading-snug text-cherry">{open.why}</p>
                </div>
              )}
            </div>
            <button type="button" onClick={() => setOpen(null)} className="caps absolute right-4 top-4 hover:text-cherry">Close</button>
          </div>
        </div>
      )}
    </>
  );
}
