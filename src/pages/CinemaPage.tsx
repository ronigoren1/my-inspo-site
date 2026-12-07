// The Cinema page: a little film library. Click a poster to read about the film.
// The films are listed in src/content/cinema.ts; posters in the folder cinema/posters.
import { useEffect, useState } from "react";
import { Gallery } from "@/components/Gallery";
import { PageHeader } from "@/components/PageHeader";
import { cinema, type Film } from "@/content/cinema";
import { findPhoto, photosIn } from "@/lib/photos";
import { usePageTitle } from "@/usePageTitle";

function Poster({ film, large }: { film: Film; large?: boolean }) {
  const photo = findPhoto("cinema/posters", film.poster);
  if (photo) {
    return <img src={large ? photo.full : photo.thumb} alt={`${film.title} poster`} className="aspect-[2/3] w-full object-cover shadow-[0_10px_30px_-12px_rgba(23,20,18,0.45)]" />;
  }
  return (
    <div className="flex aspect-[2/3] w-full items-center justify-center bg-ink p-4 text-center font-display italic text-paper">{film.title}</div>
  );
}

function Shelf({ list, onOpen, small }: { list: Film[]; onOpen: (f: Film) => void; small?: boolean }) {
  return (
    <ul className={`grid gap-x-6 gap-y-14 ${small ? "grid-cols-3 sm:grid-cols-6" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"}`}>
      {list.map((f) => (
        <li key={f.title}>
          <button type="button" onClick={() => onOpen(f)} className="group block w-full text-left" aria-label={`Read about ${f.title}`}>
            <div className="transition-transform duration-500 group-hover:-translate-y-2"><Poster film={f} /></div>
            <p className="mt-4 font-display text-lg italic leading-snug group-hover:text-cherry">{f.title}</p>
            <p className="caps mt-1 text-[0.62rem] text-soft">{f.year}</p>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function CinemaPage() {
  usePageTitle("Cinema");
  const [open, setOpen] = useState<Film | null>(null);
  const stills = photosIn("cinema");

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
      <PageHeader title="Cinema">{cinema.intro || null}</PageHeader>

      <section className="mx-auto max-w-6xl px-5 md:px-10">
        <h2 className="caps border-b border-ink pb-4 text-center">My favourites</h2>
        <p className="mt-4 text-center italic-serif text-lg text-soft">click a film to read more</p>
        <div className="mt-12"><Shelf list={cinema.favourites} onOpen={setOpen} /></div>
      </section>

      <section className="mx-auto mt-28 max-w-6xl px-5 md:px-10">
        <h2 className="caps border-b border-ink pb-4 text-center">The classics &amp; more I love</h2>
        <div className="mt-12"><Shelf list={cinema.classics} onOpen={setOpen} /></div>
      </section>

      {cinema.watchlist.length > 0 && (
        <section className="mx-auto mt-28 max-w-6xl px-5 md:px-10">
          <h2 className="caps border-b border-line pb-4 text-center text-soft">On my watchlist</h2>
          <div className="mt-12"><Shelf list={cinema.watchlist} onOpen={setOpen} small /></div>
        </section>
      )}

      {stills.length > 0 && (
        <section className="mx-auto mt-28 max-w-6xl px-5 md:px-10">
          <h2 className="caps border-b border-line pb-4 text-center text-soft">Scenes</h2>
          <div className="mt-12"><Gallery photos={stills} columns={2} /></div>
        </section>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm md:p-10" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={open.title}>
          <div className="reveal relative grid max-h-full w-full max-w-4xl gap-8 overflow-y-auto bg-paper p-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12 md:p-12" onClick={(e) => e.stopPropagation()}>
            <div className="mx-auto w-1/2 md:w-full"><Poster film={open} large /></div>
            <div className="flex flex-col justify-center">
              <p className="caps text-soft">{open.year}</p>
              <h3 className="mt-4 text-[clamp(2.2rem,4.5vw,3.8rem)] italic leading-[1.02]">{open.title}</h3>
              <p className="caps mt-4 text-soft">Directed by {open.by}</p>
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
