// ─────────────────────────────────────────────────────────────
//  CINEMA PAGE  →  /cinema   (your film library)
//
//  Each film is one { ... } block. To add a film, copy a block and change it.
//  poster: the file name of the poster in the folder  cinema/posters
//  about:  a short description of the film
//  why:    ✏️ why YOU love it - shown in red when someone clicks the poster
//  The film stills further down the page come from the folder  cinema
// ─────────────────────────────────────────────────────────────

export type Film = {
  title: string;
  by: string;
  year: number;
  poster: string;
  about: string;
  why: string;
};

export const cinema: { intro: string; favourites: Film[]; classics: Film[]; watchlist: Film[] } = {
  intro: "the films I could watch a hundred times.",

  favourites: [
    { title: "Breakfast at Tiffany's", by: "Blake Edwards", year: 1961, poster: "breakfast-at-tiffanys.jpg", about: "Holly Golightly, Audrey Hepburn in a little black dress, and New York at dawn outside Tiffany's window.", why: "" },
    { title: "The Wolf of Wall Street", by: "Martin Scorsese", year: 2013, poster: "wolf-of-wall-street.jpg", about: "The rise and spectacular fall of Jordan Belfort, a stockbroker who wanted everything - and took it.", why: "" },
    { title: "Notting Hill", by: "Roger Michell", year: 1999, poster: "notting-hill.jpg", about: "A London bookseller and the most famous actress in the world. \"I'm also just a girl, standing in front of a boy.\"", why: "" },
    { title: "A Rainy Day in New York", by: "Woody Allen", year: 2019, poster: "rainy-day-in-new-york.jpg", about: "A young couple's weekend in Manhattan goes in two very different directions - in the rain, of course.", why: "" },
    { title: "Midnight in Paris", by: "Woody Allen", year: 2011, poster: "midnight-in-paris.jpg", about: "A writer in Paris finds that at midnight he can step into the 1920s - Fitzgerald, Hemingway and all.", why: "" },
    { title: "Ocean's Eleven", by: "Steven Soderbergh", year: 2001, poster: "oceans-eleven.jpg", about: "Danny Ocean and his crew plan to rob three Las Vegas casinos in one night. Effortlessly cool.", why: "" },
    { title: "Casino Royale", by: "Martin Campbell", year: 2006, poster: "casino-royale.jpg", about: "Daniel Craig's first Bond: a poker game in Montenegro, and Vesper Lynd.", why: "" },
    { title: "Clueless", by: "Amy Heckerling", year: 1995, poster: "clueless.jpg", about: "Cher Horowitz, Beverly Hills, plaid skirts and matchmaking - Emma, reimagined.", why: "" },
    { title: "To Rome with Love", by: "Woody Allen", year: 2012, poster: "to-rome-with-love.jpg", about: "Four love stories woven through the streets of Rome.", why: "" },
  ],

  classics: [
    { title: "Roman Holiday", by: "William Wyler", year: 1953, poster: "roman-holiday.jpg", about: "A princess escapes her royal duties for one day in Rome with a reporter and a Vespa.", why: "" },
    { title: "How to Marry a Millionaire", by: "Jean Negulesco", year: 1953, poster: "how-to-marry-a-millionaire.jpg", about: "Three models rent a Manhattan penthouse to catch rich husbands.", why: "" },
    { title: "Gentlemen Prefer Blondes", by: "Howard Hawks", year: 1953, poster: "gentlemen-prefer-blondes.jpg", about: "Marilyn Monroe and Jane Russell sail to Paris. Diamonds are a girl's best friend.", why: "" },
    { title: "Sabrina", by: "Billy Wilder", year: 1954, poster: "sabrina.jpg", about: "The chauffeur's daughter comes home from Paris transformed - and two brothers fall for her.", why: "" },
    { title: "Rear Window", by: "Alfred Hitchcock", year: 1954, poster: "rear-window.jpg", about: "A photographer stuck at home watches his neighbours through the window and suspects a murder.", why: "" },
    { title: "To Catch a Thief", by: "Alfred Hitchcock", year: 1955, poster: "to-catch-a-thief.jpg", about: "Cary Grant and Grace Kelly on the French Riviera, and a jewel thief on the rooftops.", why: "" },
    { title: "High Society", by: "Charles Walters", year: 1956, poster: "high-society.jpg", about: "Grace Kelly's last film - a society wedding in Newport, with Bing Crosby and Frank Sinatra.", why: "" },
    { title: "Funny Face", by: "Stanley Donen", year: 1957, poster: "funny-face.jpg", about: "A Greenwich Village bookshop clerk becomes a fashion model in Paris.", why: "" },
    { title: "Charade", by: "Stanley Donen", year: 1963, poster: "charade.jpg", about: "Audrey Hepburn and Cary Grant in Paris, a missing fortune and nobody is who they seem.", why: "" },
    { title: "How to Steal a Million", by: "William Wyler", year: 1966, poster: "how-to-steal-a-million.jpg", about: "To save her father, an art forger's daughter plans to steal his fake statue from a Paris museum.", why: "" },
    { title: "La Piscine", by: "Jacques Deray", year: 1969, poster: "la-piscine.jpg", about: "Alain Delon and Romy Schneider, a villa near Saint-Tropez, and a summer that turns dangerous.", why: "" },
    { title: "Scarface", by: "Brian De Palma", year: 1983, poster: "scarface.jpg", about: "Tony Montana's rise and fall in Miami. \"The world is yours.\"", why: "" },
    { title: "Dirty Dancing", by: "Emile Ardolino", year: 1987, poster: "dirty-dancing.jpg", about: "A summer resort in the Catskills, a dance teacher, and nobody puts Baby in a corner.", why: "" },
    { title: "When Harry Met Sally...", by: "Rob Reiner", year: 1989, poster: "when-harry-met-sally.jpg", about: "Can men and women ever just be friends? Twelve years in New York to find out.", why: "" },
    { title: "Sleepless in Seattle", by: "Nora Ephron", year: 1993, poster: "sleepless-in-seattle.jpg", about: "A widower on a late-night radio show, a woman across the country, and the top of the Empire State Building.", why: "" },
    { title: "You've Got Mail", by: "Nora Ephron", year: 1998, poster: "youve-got-mail.jpg", about: "Two bookshop owners who can't stand each other fall in love by email.", why: "" },
    { title: "How to Lose a Guy in 10 Days", by: "Donald Petrie", year: 2003, poster: "how-to-lose-a-guy.jpg", about: "A magazine writer tries to drive a man away in ten days, while he tries to make her fall for him.", why: "" },
  ],

  watchlist: [
    { title: "Rope", by: "Alfred Hitchcock", year: 1948, poster: "rope.jpg", about: "Two young men hold a dinner party around the chest where they've hidden a body.", why: "" },
    { title: "Some Like It Hot", by: "Billy Wilder", year: 1959, poster: "some-like-it-hot.jpg", about: "Two musicians in disguise join an all-women band - and Marilyn Monroe.", why: "" },
    { title: "L'Eclisse", by: "Michelangelo Antonioni", year: 1962, poster: "leclisse.jpg", about: "Monica Vitti and Alain Delon in Rome - a love affair told in silences.", why: "" },
    { title: "The Godfather", by: "Francis Ford Coppola", year: 1972, poster: "the-godfather.jpg", about: "The Corleone family, power, loyalty and an offer you can't refuse.", why: "" },
    { title: "Annie Hall", by: "Woody Allen", year: 1977, poster: "annie-hall.jpg", about: "A New York comedian looks back on his romance with Annie Hall.", why: "" },
    { title: "Manhattan", by: "Woody Allen", year: 1979, poster: "manhattan.jpg", about: "Gershwin, black and white, and a city in love with itself.", why: "" },
  ],
};
