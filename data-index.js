// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  anime: { n: "Anime series", count: 1269, min: 4, person: 0, f: ["Studio", "Director", "Based on", "Network"] },
  movie: { n: "Anime movies", count: 599, min: 4, person: 0, f: ["Director", "Studio", "Based on", "Music by"] },
  manga: { n: "Manga", count: 2914, min: 4, person: 0, f: ["Author", "Illustrator", "Publisher", "Magazine"] },
  lightnovel: { n: "Light novels", count: 639, min: 3, person: 0, f: ["Author", "Illustrator", "Publisher"] },
  character: { n: "Anime and manga characters", count: 733, min: 4, person: 0, f: ["Appears in", "Created by", "Voiced by"] },
  studio: { n: "Animation studios", count: 195, min: 4, person: 0, f: ["Founded by", "Headquarters", "Owner"] },
  mangaka: { n: "Manga artists", count: 686, min: 5, person: 1, f: ["Notable works", "Awards"] },
  seiyu: { n: "Voice actors", count: 1107, min: 7, person: 1, f: ["Awards", "Agency"] }
};
