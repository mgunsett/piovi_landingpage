import crestBanfield from "@/assets/crest-banfield.png";
import crestDefensa from "@/assets/crest-defensa.png";
import crestRacing from "@/assets/crest-racing.png";
import crestCruzAzul from "@/assets/crest-cruzazul.png";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";

export const player = {
  firstName: "Gonzalo",
  lastName: "Piovi",
  fullName: "Gonzalo Nicolás Piovi",
  shortName: "PIOVI",
  number: 5,
  position: "Defensor Central / Lateral Izquierdo",
  positionShort: "DEFENSA",
  currentClub: "Cruz Azul",
  league: "Liga MX",
  nationality: "Argentino",
  birthDate: "1994-08-23",
  birthPlace: "Bahía Blanca, Argentina",
  height: 178,
  weight: 74,
  preferredFoot: "Izquierdo",
  marketValue: "€4.5M",
  tagline: "Del área propia al área rival.",
  bio: "Defensor argentino con paso por el fútbol sudamericano y europeo, hoy referente de la zaga de Cruz Azul. Inteligencia táctica, salida limpia y carácter para ganar duelos en cualquier cancha.",
};

export const seasonStats = [
  { label: "Partidos",          value: 38,   suffix: "" },
  { label: "Goles",             value: 4,    suffix: "" },
  { label: "Asistencias",       value: 6,    suffix: "" },
  { label: "Minutos",           value: 3210, suffix: "'" },
  { label: "Pases completados", value: 87,   suffix: "%" },
  { label: "Duelos ganados",    value: 72,   suffix: "%" },
];

export const clubs = [
  {
    id: "banfield",
    name: "Club Atlético Banfield",
    shortName: "Banfield",
    country: "Argentina",
    years: "2014 — 2017",
    yearStart: 2014,
    yearEnd: 2017,
    matches: 52,
    goals: 1,
    crest: crestBanfield,
    highlight: "Debut profesional en Primera División.",
  },
  {
    id: "defensa",
    name: "Defensa y Justicia",
    shortName: "Defensa y Justicia",
    country: "Argentina",
    years: "2017 — 2021",
    yearStart: 2017,
    yearEnd: 2021,
    matches: 121,
    goals: 6,
    crest: crestDefensa,
    highlight: "Campeón Copa Sudamericana 2020.",
  },
  {
    id: "racing",
    name: "Racing Club",
    shortName: "Racing",
    country: "Argentina",
    years: "2022 — 2023",
    yearStart: 2022,
    yearEnd: 2023,
    matches: 64,
    goals: 3,
    crest: crestRacing,
    highlight: "Pieza clave en la zaga académica.",
  },
  {
    id: "cruzazul",
    name: "Cruz Azul FC",
    shortName: "Cruz Azul",
    country: "México",
    years: "2024 — Presente",
    yearStart: 2024,
    yearEnd: "—",
    matches: 38,
    goals: 4,
    crest: crestCruzAzul,
    highlight: "Subcampeón Liga MX Clausura 2024.",
  },
];

export const trophies = [
  { title: "Copa Sudamericana",         club: "Defensa y Justicia", year: 2020, type: "Internacional" },
  { title: "Trofeo de Campeones",       club: "Defensa y Justicia", year: 2020, type: "Nacional" },
  { title: "Subcampeón Liga MX",        club: "Cruz Azul",          year: 2024, type: "Liga" },
  { title: "Mejor defensor del torneo", club: "Defensa y Justicia", year: 2020, type: "Individual" },
  { title: "Equipo ideal Liga MX",      club: "Cruz Azul",          year: 2024, type: "Individual" },
  { title: "Recopa Sudamericana",       club: "Defensa y Justicia", year: 2021, type: "Internacional" },
];

export const videos = [
  {
    id: "v1",
    title: "Cabezazo a la red — Final Sudamericana",
    category: "Gol",
    duration: "0:42",
    poster: gallery4,
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  },
  {
    id: "v2",
    title: "Salida limpia y asistencia clave",
    category: "Asistencia",
    duration: "0:31",
    poster: gallery1,
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  },
  {
    id: "v3",
    title: "Quite, robo y proyección",
    category: "Jugada",
    duration: "0:28",
    poster: gallery3,
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  },
  {
    id: "v4",
    title: "Gol de tiro libre vs América",
    category: "Gol",
    duration: "0:38",
    poster: gallery5,
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  },
  {
    id: "v5",
    title: "Charla post-partido",
    category: "Entrevista",
    duration: "1:12",
    poster: gallery2,
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  },
  {
    id: "v6",
    title: "Centro al área y asistencia",
    category: "Asistencia",
    duration: "0:22",
    poster: gallery4,
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  },
];

export const galleryImages = [
  { src: gallery1, alt: "Piovi corriendo en el estadio al atardecer" },
  { src: gallery2, alt: "Retrato editorial de Piovi" },
  { src: gallery3, alt: "Estadio repleto de noche" },
  { src: gallery4, alt: "Celebración de gol" },
  { src: gallery5, alt: "Atando los botines antes del partido" },
];

export const press = [
  {
    outlet: "ESPN",
    title: "Piovi, el caudillo argentino que conquistó al Cruz Azul",
    date: "12 Mar 2025",
    excerpt: "El defensor de Bahía Blanca se ganó la cinta de capitán a fuerza de duelos ganados y liderazgo silencioso.",
    href: "#",
  },
  {
    outlet: "Olé",
    title: "De Banfield a Liga MX: la historia de un zaguero clase A",
    date: "04 Feb 2025",
    excerpt: "Un repaso por la carrera del defensor argentino que pasó por Defensa, Racing y hoy brilla en México.",
    href: "#",
  },
  {
    outlet: "Récord",
    title: "Entrevista íntima: 'Vine a ser campeón con Cruz Azul'",
    date: "21 Ene 2025",
    excerpt: "Piovi habla sin filtros sobre su llegada, el grupo y los objetivos para la temporada.",
    href: "#",
  },
  {
    outlet: "TyC Sports",
    title: "Piovi y la posibilidad de un llamado a la Selección",
    date: "08 Dic 2024",
    excerpt: "Su nivel encendió las alarmas en el cuerpo técnico de la Albiceleste.",
    href: "#",
  },
];

export const sponsors = [
  "ADIDAS", "POWERADE", "SANTANDER", "SPEED STICK",
  "QUILMES", "CORONA", "GATORADE", "PUMA",
];

export const social = {
  instagram: "https://instagram.com/",
  twitter: "https://twitter.com/",
  tiktok: "https://tiktok.com/",
  hashtag: "#PIOVI5",
  followers: 1240000,
};
