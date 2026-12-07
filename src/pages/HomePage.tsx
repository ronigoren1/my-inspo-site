import { Link } from "react-router-dom";
import { ArchSlideshow } from "@/components/ArchSlideshow";
import { Picture } from "@/components/Picture";
import { about } from "@/content/about";
import { cinema } from "@/content/cinema";
import { site } from "@/content/site";
import { cities, posts } from "@/lib/content";
import { photosIn } from "@/lib/photos";
import { usePageTitle } from "@/usePageTitle";
import { PostCard } from "./BlogPage";

function SectionTitle({ title, to, label }: { title: string; to: string; label: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 px-5 md:px-10">
      <h2 className="display-caps text-[clamp(1.7rem,4.2vw,3.4rem)]">{title}</h2>
      <Link to={to} className="link-line shrink-0">{label}</Link>
    </div>
  );
}

export function HomePage() {
  usePageTitle();
  const opening = photosIn("home");
  const arch = photosIn("architecture");
  const style = photosIn("style");
  const stills = photosIn("cinema");
  // The first three cities with photos (in your Cities order) are featured as photo cards.
  // If there are fewer than three, the last card lists the other cities instead.
  const allWithPhotos = cities.filter((c) => c.status === "visited" && c.photos.length > 0);
  const withPhotos = allWithPhotos.slice(0, allWithPhotos.length >= 3 ? 3 : 2);
  const others = cities.filter((c) => c.status === "visited" && !withPhotos.includes(c));
  const visited = cities.filter((c) => c.status === "visited");

  return (
    <>
      {/* ── Opening: your line beside an arched window where your photos take turns ── */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden px-5 pb-8 pt-24 md:px-10 md:pb-32 md:pt-28">
        <div className="grid flex-1 content-center items-center gap-10 md:grid-cols-12 md:gap-6">
          <div className="order-2 md:order-1 md:col-span-7">
            <p className="caps reveal text-soft">{site.topics.join("  ·  ")}</p>
            <h1 className="display-caps reveal mt-6 text-[clamp(1.6rem,5.4vw,5.6rem)] md:mt-10">
              {site.tagline.split("&").map((part, i, all) => (
                <span key={i}>
                  {part}
                  {i < all.length - 1 && <span className="text-cherry">&amp;</span>}
                </span>
              ))}
            </h1>
            <a href="#hello" className="caps reveal mt-10 inline-flex items-center gap-4 hover:text-cherry md:mt-14 [animation-delay:.3s]">
              <span className="inline-block h-px w-14 bg-cherry" />
              Enter
            </a>
          </div>
          <div className="order-1 md:order-2 md:col-span-4 md:col-start-9">
            <ArchSlideshow photos={opening} className="reveal mx-auto aspect-[3/4] w-[62%] md:aspect-[3/4.4] md:w-full" />
          </div>
        </div>

        {/* the cities, drifting slowly along the bottom */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden overflow-hidden whitespace-nowrap border-t border-line pb-3 pt-4 md:block" aria-hidden>
          <div className="marquee display-caps inline-block text-[3.4rem] leading-none text-ink/10">
            {[...visited, ...visited].map((c, i) => <span key={i} className="mx-8">{c.name}</span>)}
          </div>
        </div>
      </section>

      {/* ── Hi: a few words about you ── */}
      <section id="hello" className="mx-auto flex max-w-3xl scroll-mt-20 flex-col items-center px-5 pt-28 text-center md:pt-40">
        <p className="caps text-soft">About</p>
        <h2 className="display-caps mt-5 text-[clamp(1.8rem,4.4vw,3.8rem)]">{about.title}</h2>
        <p className="mt-8 max-w-xl italic-serif text-2xl leading-snug text-soft md:text-[1.75rem]">{about.short}</p>
        <Link to="/about" className="link-line mt-10 inline-block">More about me</Link>
      </section>

      {/* ── Cities ── */}
      <section className="pt-28 md:pt-40">
        <SectionTitle title="Cities" to="/cities" label="All cities" />
        <div className="mt-12 grid gap-5 px-5 md:grid-cols-3 md:gap-6 md:px-10">
          {withPhotos.map((c) => (
            <Link key={c.slug} to={`/cities/${c.slug}`} className="group">
              <Picture photo={c.photos[0]} className="aspect-[3/4]" />
              <div className="mt-4 flex items-baseline justify-between">
                <h3 className="display-caps text-xl group-hover:text-cherry md:text-2xl">{c.name}</h3>
                <span className="caps text-soft">{c.country}</span>
              </div>
            </Link>
          ))}
          {withPhotos.length < 3 && (
          <Link to="/cities" className="group flex aspect-[3/4] flex-col justify-center bg-sand p-8 text-center md:p-12">
            <p className="caps text-soft">{others.length ? "And also" : "All cities"}</p>
            <p className="mt-6 italic-serif text-3xl leading-snug md:text-[2.1rem]">
              {others.map((c) => c.name).join(" · ")}
            </p>
            <span className="link-line mx-auto mt-8 group-hover:text-cherry">Discover</span>
          </Link>
          )}
        </div>
      </section>

      {/* ── Your quote ── */}
      <section className="mx-5 mt-28 border-y border-line py-24 text-center md:mx-10 md:mt-40 md:py-36">
        <p className="mx-auto max-w-5xl font-display text-[clamp(2.2rem,5.5vw,5rem)] italic leading-[1.1] text-cherry">“{site.quote}”</p>
        <p className="caps mt-10 text-soft">{site.quoteBy}</p>
      </section>

      {/* ── Architecture: one large photo, two smaller ones ── */}
      <section className="pt-28 md:pt-40">
        <SectionTitle title="Architecture" to="/architecture" label="The gallery" />
        <div className="mt-12 grid grid-cols-12 gap-5 px-5 md:gap-6 md:px-10">
          <Link to="/architecture" className="col-span-12 md:col-span-7">
            <Picture photo={arch[0]} className="aspect-[4/5]" />
          </Link>
          <div className="col-span-12 grid grid-cols-2 gap-5 md:col-span-4 md:col-start-9 md:grid-cols-1 md:gap-6">
            <Link to="/architecture" className="md:mt-24"><Picture photo={arch[1]} className="aspect-[3/4]" /></Link>
            <Link to="/architecture"><Picture photo={arch[2]} className="aspect-[3/4]" /></Link>
          </div>
        </div>
      </section>

      {/* ── Cinema ── */}
      <section className="mt-28 grid md:mt-40 md:grid-cols-2">
        <Picture photo={stills[0]} className="aspect-[4/5] md:aspect-auto md:min-h-[90vh]" position="center 60%" />
        <div className="flex flex-col justify-center bg-ink px-8 py-20 text-paper md:px-20">
          <p className="caps text-paper/50">Cinema</p>
          <h2 className="display-caps mt-5 text-[clamp(1.8rem,4vw,3.4rem)]">Films I love</h2>
          <ul className="mt-10 space-y-2">
            {cinema.favourites.slice(0, 6).map(({ title: f }) => (
              <li key={f} className="italic-serif text-2xl md:text-3xl">{f}</li>
            ))}
          </ul>
          <Link to="/cinema" className="link-line mt-12 self-start">Enter the cinema</Link>
        </div>
      </section>

      {/* ── Style: a row of four, staggered ── */}
      <section className="pt-28 md:pt-40">
        <SectionTitle title="Style" to="/style" label="See more" />
        <div className="mt-12 grid grid-cols-2 gap-5 px-5 md:grid-cols-4 md:gap-6 md:px-10">
          {style.slice(0, 4).map((p, i) => (
            <Link key={p.file} to="/style" className={i % 2 === 1 ? "mt-12 md:mt-20" : ""}>
              <Picture photo={p} className="aspect-[3/4]" />
            </Link>
          ))}
        </div>
      </section>

      {/* ── From the blog (appears once you've written a post) ── */}
      {posts.length > 0 && (
        <section className="pt-28 md:pt-40">
          <SectionTitle title="From the blog" to="/blog" label="All stories" />
          <div className="mt-12 grid gap-x-6 gap-y-14 px-5 sm:grid-cols-2 md:px-10 lg:grid-cols-3">
            {posts.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        </section>
      )}
    </>
  );
}
