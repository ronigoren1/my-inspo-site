// ─────────────────────────────────────────────────────────────
//  BOOKS PAGE  →  /books   (your library)
//
//  Each book is one { ... } block. To add a book, copy a block and change it.
//  cover: the file name of the cover in the folder  books/covers
//         (leave "" and an elegant cloth cover is drawn instead)
//  about: a short description of the book
//  why:   ✏️ why YOU love it - shown in red when someone clicks the cover
//  Photos at the very top of the page come from the folder  books
// ─────────────────────────────────────────────────────────────

export type Book = {
  title: string;
  by: string;
  year: number;
  cover: string;
  about: string;
  why: string;
};

export const books: { intro: string; library: Book[]; nightstand: Book[] } = {
  intro: "the books that stayed with me - and the ones waiting on my nightstand.",

  library: [
    {
      title: "A Moveable Feast", by: "Ernest Hemingway", year: 1964, cover: "moveable-feast.jpg",
      about: "Hemingway's memoir of his years as a young, poor and happy writer in 1920s Paris - the cafés, the Left Bank, Fitzgerald and Gertrude Stein.",
      why: "",
    },
    {
      title: "The Great Gatsby", by: "F. Scott Fitzgerald", year: 1925, cover: "great-gatsby.jpg",
      about: "Jay Gatsby's glittering parties on Long Island, and the one woman he throws them for. The Jazz Age at its most beautiful and its most hollow.",
      why: "",
    },
    {
      title: "All the Sad Young Men", by: "F. Scott Fitzgerald", year: 1926, cover: "sad-young-men.jpg",
      about: "Fitzgerald's short stories of youth, money and love in the 1920s, including \"Winter Dreams\" and \"The Rich Boy\".",
      why: "",
    },
    {
      title: "Atlas Shrugged", by: "Ayn Rand", year: 1957, cover: "atlas-shrugged.jpg",
      about: "The thinkers and builders of the world quietly go on strike, while Dagny Taggart fights to keep her railroad running.",
      why: "",
    },
    {
      title: "The Fountainhead", by: "Ayn Rand", year: 1943, cover: "fountainhead.jpg",
      about: "Howard Roark, an architect who refuses to design anything he doesn't believe in - whatever it costs him.",
      why: "",
    },
    {
      title: "The Catcher in the Rye", by: "J.D. Salinger", year: 1951, cover: "catcher-in-the-rye.jpg",
      about: "A few winter days in New York with Holden Caulfield, sixteen, restless and searching for something real.",
      why: "",
    },
    {
      title: "1984", by: "George Orwell", year: 1949, cover: "nineteen-eighty-four.jpg",
      about: "Winston Smith dares to think for himself in a world where Big Brother is always watching.",
      why: "",
    },
    {
      title: "Shantaram", by: "Gregory David Roberts", year: 2003, cover: "shantaram.jpg",
      about: "An escaped convict finds a new life - and a new self - in the streets, slums and underworld of Bombay.",
      why: "",
    },
    {
      title: "Steve Jobs", by: "Walter Isaacson", year: 2011, cover: "steve-jobs.jpg",
      about: "The life of Apple's co-founder, told through hundreds of interviews with Jobs and the people around him.",
      why: "",
    },
    {
      title: "Elon Musk", by: "Walter Isaacson", year: 2023, cover: "elon-musk.jpg",
      about: "Two years shadowing Musk across Tesla, SpaceX and Twitter - the drive, the risks and the cost.",
      why: "",
    },
    {
      title: "The Everyday Hero Manifesto", by: "Robin Sharma", year: 2021, cover: "",
      about: "Robin Sharma on habits, focus and quiet mastery - how ordinary days add up to an extraordinary life.",
      why: "",
    },
    {
      title: "The 4-Hour Workweek", by: "Tim Ferriss", year: 2007, cover: "four-hour-workweek.jpg",
      about: "How to escape the 9-to-5, live anywhere and design a life around freedom instead of someday.",
      why: "",
    },
    {
      title: "Twisted Love", by: "Ana Huang", year: 2021, cover: "ana-huang.jpg",
      about: "The first of Ana Huang's Twisted series - the romance novels that are pure, delicious escape.",
      why: "",
    },
  ],

  nightstand: [
    {
      title: "Shoe Dog", by: "Phil Knight", year: 2016, cover: "shoe-dog.jpg",
      about: "Phil Knight's memoir of building Nike, from selling shoes out of his car to a global brand.",
      why: "",
    },
    {
      title: "Shōgun", by: "James Clavell", year: 1975, cover: "shogun.jpg",
      about: "An English navigator shipwrecked in feudal Japan, caught between warlords, honour and love.",
      why: "",
    },
    {
      title: "The Kite Runner", by: "Khaled Hosseini", year: 2003, cover: "kite-runner.jpg",
      about: "A friendship between two boys in Kabul, a betrayal, and the long road back to make it right.",
      why: "",
    },
  ],
};
