// The About page. The words are in src/content/about.ts.
import { Link } from "react-router-dom";
import { about } from "@/content/about";
import { usePageTitle } from "@/usePageTitle";

export function AboutPage() {
  usePageTitle("About");

  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-5 pb-10 pt-20 text-center md:pt-32">
      <p className="caps reveal text-soft">About</p>
      <h1 className="display-caps reveal mt-6 text-[clamp(1.9rem,5.5vw,4.8rem)]">{about.title}</h1>
      <p className="reveal mt-8 italic-serif text-2xl leading-snug text-cherry md:text-3xl">{about.intro}</p>
      <div className="mt-12 max-w-2xl space-y-6 font-serif text-xl leading-relaxed md:text-[1.4rem]">
        {about.paragraphs.map((p, i) => (
          <p key={p} className={i === 0 ? "font-display text-3xl italic leading-snug md:text-4xl" : ""}>{p}</p>
        ))}
      </div>
      <div className="mt-14 flex flex-wrap justify-center gap-8">
        <Link to="/cities" className="link-line">My cities</Link>
        <Link to="/contact" className="link-line">Write to me</Link>
      </div>
    </section>
  );
}
