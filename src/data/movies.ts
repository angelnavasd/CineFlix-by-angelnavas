export interface Showtime {
  id: string;
  time: string;
  format: string; // e.g., '2D', '3D', '4D', 'IMAX', 'VIP'
  lang: string;   // e.g., 'Español', 'Subtitulada', 'Doblada'
  screen: string; // e.g., 'Sala 1', 'Sala 4DX', 'Sala IMAX 4K'
}

export interface Movie {
  id: string;
  title: string;
  originalTitle: string;
  poster: string;
  backdrop: string;
  synopsis: string;
  duration: string;
  rating: string;
  genre: string[];
  score: number;
  releaseYear: number;
  isFeatured?: boolean;
  isTrending?: boolean;
  isRecentRelease?: boolean;
  roomTypes: string[];
  languages: string[];
  price: number;
  showtimesByBranch: Record<string, Showtime[]>;
}

export const MOVIES: Movie[] = [
  // HERO FEATURED MOVIES (Shown ONLY in Hero Section Slider)
  {
    id: "m-hero-1",
    title: "Dune: Parte Dos",
    originalTitle: "Dune: Part Two",
    poster: "https://image.tmdb.org/t/p/w500/6izwz7rsy95ARzTR3poZ8H6c5pp.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/eZ239CUp1d6OryZEBPnO2n87gMG.jpg",
    synopsis: "Paul Atreides se une a Chani y a los Fremen mientras busca venganza contra los conspiradores que destruyeron a su familia, enfrentando una elección entre el amor y el destino del universo.",
    duration: "166 min",
    rating: "+13",
    genre: ["Ciencia Ficción", "Aventura", "Acción"],
    score: 4.9,
    releaseYear: 2024,
    isFeatured: true,
    isTrending: true,
    isRecentRelease: false,
    roomTypes: ["IMAX", "3D", "VIP"],
    languages: ["Subtitulada", "Doblada", "Español"],
    price: 8500,
    showtimesByBranch: {
      "b1": [
        { id: "st-d1", time: "14:30", format: "IMAX", lang: "Subtitulada", screen: "Sala IMAX 1" },
        { id: "st-d2", time: "17:45", format: "IMAX", lang: "Subtitulada", screen: "Sala IMAX 1" },
        { id: "st-d3", time: "21:00", format: "VIP", lang: "Subtitulada", screen: "Sala VIP Premier" },
        { id: "st-d4", time: "23:45", format: "IMAX", lang: "Subtitulada", screen: "Sala IMAX 1" },
      ],
      "b2": [
        { id: "st-d5", time: "13:15", format: "3D", lang: "Doblada", screen: "Sala 2" },
        { id: "st-d6", time: "16:40", format: "3D", lang: "Subtitulada", screen: "Sala 2" },
        { id: "st-d7", time: "20:15", format: "VIP", lang: "Subtitulada", screen: "Sala VIP Luxe" },
      ],
      "b3": [
        { id: "st-d8", time: "15:00", format: "3D", lang: "Doblada", screen: "Sala 3" },
        { id: "st-d9", time: "18:30", format: "3D", lang: "Doblada", screen: "Sala 3" },
        { id: "st-d10", time: "22:00", format: "VIP", lang: "Subtitulada", screen: "Sala VIP Premier" },
      ]
    }
  },
  {
    id: "m-hero-2",
    title: "Avatar: El Camino del Agua",
    originalTitle: "Avatar: The Way of Water",
    poster: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/kJsPVzdyBrYHLomuNv5SJDXUQ2f.jpg",
    synopsis: "Jake Sully vive con su nueva familia formada en el planeta Pandora. Una amenaza conocida regresa y Jake debe trabajar con Neytiri y el ejército Na'vi para proteger su hogar marítimo.",
    duration: "192 min",
    rating: "+13",
    genre: ["Fantasía", "Acción", "Aventura"],
    score: 4.9,
    releaseYear: 2023,
    isFeatured: true,
    isTrending: true,
    isRecentRelease: false,
    roomTypes: ["3D", "4D", "IMAX"],
    languages: ["Doblada", "Subtitulada", "Español"],
    price: 8800,
    showtimesByBranch: {
      "b1": [
        { id: "st-av1", time: "13:00", format: "4D", lang: "Doblada", screen: "Sala 4DX Motion" },
        { id: "st-av2", time: "16:45", format: "4D", lang: "Doblada", screen: "Sala 4DX Motion" },
        { id: "st-av3", time: "20:30", format: "IMAX", lang: "Subtitulada", screen: "Sala IMAX 1" },
        { id: "st-av4", time: "23:55", format: "IMAX", lang: "Subtitulada", screen: "Sala IMAX 1" },
      ],
      "b2": [
        { id: "st-av5", time: "14:00", format: "3D", lang: "Doblada", screen: "Sala 1" },
        { id: "st-av6", time: "18:15", format: "3D", lang: "Subtitulada", screen: "Sala 1" },
        { id: "st-av7", time: "21:45", format: "4D", lang: "Doblada", screen: "Sala 4DX Motion" },
      ],
      "b3": [
        { id: "st-av8", time: "15:30", format: "3D", lang: "Español", screen: "Sala 2" },
        { id: "st-av9", time: "19:40", format: "3D", lang: "Subtitulada", screen: "Sala 2" },
      ]
    }
  },
  {
    id: "m-hero-3",
    title: "Spider-Man: Across the Spider-Verse",
    originalTitle: "Spider-Man: Across the Spider-Verse",
    poster: "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    backdrop: "https://images.unsplash.com/photo-1635863138275-d9b33299680b?q=80&w=1600&auto=format&fit=crop",
    synopsis: "Miles Morales es catapultado a través del Multiverso, donde se encuentra con un equipo de Spider-Personas encargadas de proteger su existencia frente a una temible amenaza común.",
    duration: "140 min",
    rating: "TE",
    genre: ["Animación", "Acción", "Superhéroes"],
    score: 4.9,
    releaseYear: 2023,
    isFeatured: true,
    isTrending: true,
    isRecentRelease: false,
    roomTypes: ["3D", "2D", "VIP"],
    languages: ["Doblada", "Subtitulada"],
    price: 8000,
    showtimesByBranch: {
      "b1": [
        { id: "st-sp1", time: "12:45", format: "3D", lang: "Doblada", screen: "Sala 3D Master" },
        { id: "st-sp2", time: "15:30", format: "3D", lang: "Doblada", screen: "Sala 3D Master" },
        { id: "st-sp3", time: "18:15", format: "VIP", lang: "Subtitulada", screen: "Sala VIP Premier" },
        { id: "st-sp4", time: "21:30", format: "VIP", lang: "Subtitulada", screen: "Sala VIP Premier" },
      ],
      "b2": [
        { id: "st-sp5", time: "13:30", format: "2D", lang: "Doblada", screen: "Sala 3" },
        { id: "st-sp6", time: "16:45", format: "2D", lang: "Doblada", screen: "Sala 3" },
        { id: "st-sp7", time: "20:00", format: "2D", lang: "Subtitulada", screen: "Sala 3" },
      ],
      "b3": [
        { id: "st-sp8", time: "14:15", format: "3D", lang: "Doblada", screen: "Sala 1" },
        { id: "st-sp9", time: "17:30", format: "3D", lang: "Doblada", screen: "Sala 1" },
        { id: "st-sp10", time: "20:45", format: "VIP", lang: "Subtitulada", screen: "Sala VIP Premier" },
      ]
    }
  },
  {
    id: "m-hero-4",
    title: "Intensamente 2",
    originalTitle: "Inside Out 2",
    poster: "https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/p5ozvmdgsmbWe0H8Xk7Rc8SCwAB.jpg",
    synopsis: "Riley entra en la adolescencia y el cuartel general sufre una demolición para hacer sitio a nuevas emociones inesperadas: Ansiedad, Envidia, Vergüenza y Ennui.",
    duration: "100 min",
    rating: "TE",
    genre: ["Animación", "Comedia", "Familiar"],
    score: 4.9,
    releaseYear: 2024,
    isFeatured: true,
    isTrending: true,
    isRecentRelease: false,
    roomTypes: ["3D", "2D", "VIP"],
    languages: ["Doblada", "Español"],
    price: 7500,
    showtimesByBranch: {
      "b1": [
        { id: "st-in1", time: "12:00", format: "2D", lang: "Doblada", screen: "Sala 2" },
        { id: "st-in2", time: "14:15", format: "2D", lang: "Doblada", screen: "Sala 2" },
        { id: "st-in3", time: "16:30", format: "2D", lang: "Doblada", screen: "Sala 2" },
        { id: "st-in4", time: "18:45", format: "2D", lang: "Doblada", screen: "Sala 2" },
        { id: "st-in5", time: "21:00", format: "VIP", lang: "Doblada", screen: "Sala VIP Premier" },
      ],
      "b2": [
        { id: "st-in6", time: "13:00", format: "2D", lang: "Doblada", screen: "Sala 1" },
        { id: "st-in7", time: "15:15", format: "2D", lang: "Doblada", screen: "Sala 1" },
        { id: "st-in8", time: "17:30", format: "2D", lang: "Doblada", screen: "Sala 1" },
      ],
      "b3": [
        { id: "st-in9", time: "12:30", format: "2D", lang: "Doblada", screen: "Sala 3" },
        { id: "st-in10", time: "14:45", format: "2D", lang: "Doblada", screen: "Sala 3" },
        { id: "st-in11", time: "17:00", format: "2D", lang: "Doblada", screen: "Sala 3" },
      ]
    }
  },

  // 2026 RECENT RELEASES (Shown strictly in Recent Releases Grid on Landing Page & Cartelera)
  {
    id: "m-rec-1",
    title: "La Odisea",
    originalTitle: "La Odisea",
    poster: "https://editorialverbum.es/wp-content/uploads/2026/07/La_odisea-983528858-large-296x470.webp",
    backdrop: "https://image.tmdb.org/t/p/original/eZ239CUp1d6OryZEBPnO2n87gMG.jpg",
    synopsis: "La épica travesía de Homero llevada a la pantalla grande. El viaje legendario de Ulises tras la caída de Troya, luchando contra criaturas míticas y dioses en su odisea de regreso a Ítaca.",
    duration: "172 min",
    rating: "+13",
    genre: ["Épico", "Aventura", "Historia"],
    score: 4.9,
    releaseYear: 2026,
    isFeatured: false,
    isTrending: true,
    isRecentRelease: true,
    roomTypes: ["IMAX", "3D", "VIP"],
    languages: ["Subtitulada", "Doblada", "Español"],
    price: 9500,
    showtimesByBranch: {
      "b1": [
        { id: "st-od1", time: "14:00", format: "IMAX", lang: "Subtitulada", screen: "Sala IMAX 1" },
        { id: "st-od2", time: "17:30", format: "IMAX", lang: "Subtitulada", screen: "Sala IMAX 1" },
        { id: "st-od3", time: "21:15", format: "VIP", lang: "Subtitulada", screen: "Sala VIP Premier" },
        { id: "st-od4", time: "23:50", format: "IMAX", lang: "Subtitulada", screen: "Sala IMAX 1" },
      ],
      "b2": [
        { id: "st-od5", time: "15:30", format: "3D", lang: "Doblada", screen: "Sala 2" },
        { id: "st-od6", time: "19:00", format: "3D", lang: "Subtitulada", screen: "Sala 2" },
        { id: "st-od7", time: "22:15", format: "VIP", lang: "Subtitulada", screen: "Sala VIP Luxe" },
      ],
      "b3": [
        { id: "st-od8", time: "13:45", format: "3D", lang: "Doblada", screen: "Sala 3" },
        { id: "st-od9", time: "17:15", format: "3D", lang: "Doblada", screen: "Sala 3" },
        { id: "st-od10", time: "20:30", format: "VIP", lang: "Subtitulada", screen: "Sala VIP Premier" },
      ]
    }
  },
  {
    id: "m-rec-2",
    title: "Obsession",
    originalTitle: "Obsession (Dir. Curry Barker)",
    poster: "/images/obsession_poster.jpg",
    backdrop: "/images/obsession_poster.jpg",
    synopsis: "Escrita y dirigida por Curry Barker. Ganadora del Festival de Sitges. Ten cuidado con lo que deseas... Un fascinante thriller psicológico que explora la obsesión sin límites.",
    duration: "130 min",
    rating: "+16",
    genre: ["Thriller", "Misterio", "Terror"],
    score: 4.8,
    releaseYear: 2026,
    isFeatured: false,
    isTrending: true,
    isRecentRelease: true,
    roomTypes: ["2D", "VIP"],
    languages: ["Subtitulada", "Español"],
    price: 8800,
    showtimesByBranch: {
      "b1": [
        { id: "st-ob1", time: "14:15", format: "2D", lang: "Subtitulada", screen: "Sala 4" },
        { id: "st-ob2", time: "16:30", format: "VIP", lang: "Subtitulada", screen: "Sala VIP Premier" },
        { id: "st-ob3", time: "19:00", format: "VIP", lang: "Subtitulada", screen: "Sala VIP Premier" },
        { id: "st-ob4", time: "21:45", format: "2D", lang: "Subtitulada", screen: "Sala 4" },
      ],
      "b2": [
        { id: "st-ob5", time: "15:30", format: "2D", lang: "Español", screen: "Sala 3" },
        { id: "st-ob6", time: "18:00", format: "VIP", lang: "Subtitulada", screen: "Sala VIP Luxe" },
        { id: "st-ob7", time: "20:45", format: "2D", lang: "Subtitulada", screen: "Sala 3" },
      ],
      "b3": [
        { id: "st-ob8", time: "16:00", format: "2D", lang: "Español", screen: "Sala 2" },
        { id: "st-ob9", time: "18:45", format: "2D", lang: "Español", screen: "Sala 2" },
        { id: "st-ob10", time: "21:30", format: "VIP", lang: "Subtitulada", screen: "Sala VIP Premier" },
      ]
    }
  },
  {
    id: "m-rec-3",
    title: "28 Years Later: The Bone Temple",
    originalTitle: "28 Years Later: The Bone Temple",
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/b/b8/28_Years_Later%2C_The_Bone_Temple_poster.jpg/250px-28_Years_Later%2C_The_Bone_Temple_poster.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/veIyxxi5Gs8gvztLEW1Ysb8rrzs.jpg",
    synopsis: "Dirigida por Nia DaCosta con guion de Alex Garland. Reparto: Cillian Murphy, Aaron Taylor-Johnson, Ralph Fiennes. Continuación directa de la aclamada saga distópica.",
    duration: "145 min",
    rating: "+18",
    genre: ["Terror", "Ciencia Ficción", "Distopía"],
    score: 4.9,
    releaseYear: 2026,
    isFeatured: false,
    isTrending: true,
    isRecentRelease: true,
    roomTypes: ["4D", "IMAX", "VIP"],
    languages: ["Subtitulada", "Doblada"],
    price: 9200,
    showtimesByBranch: {
      "b1": [
        { id: "st-281", time: "15:00", format: "IMAX", lang: "Subtitulada", screen: "Sala IMAX 1" },
        { id: "st-282", time: "18:30", format: "4D", lang: "Subtitulada", screen: "Sala 4DX Motion" },
        { id: "st-283", time: "21:15", format: "4D", lang: "Doblada", screen: "Sala 4DX Motion" },
        { id: "st-284", time: "23:45", format: "VIP", lang: "Subtitulada", screen: "Sala VIP Premier" },
      ],
      "b2": [
        { id: "st-285", time: "14:15", format: "4D", lang: "Doblada", screen: "Sala 4DX Motion" },
        { id: "st-286", time: "17:00", format: "4D", lang: "Doblada", screen: "Sala 4DX Motion" },
        { id: "st-287", time: "20:15", format: "VIP", lang: "Subtitulada", screen: "Sala VIP Luxe" },
      ],
      "b3": [
        { id: "st-288", time: "16:30", format: "VIP", lang: "Subtitulada", screen: "Sala VIP Premier" },
        { id: "st-289", time: "20:00", format: "VIP", lang: "Subtitulada", screen: "Sala VIP Premier" },
        { id: "st-2810", time: "23:00", format: "4D", lang: "Subtitulada", screen: "Sala 4DX Motion" },
      ]
    }
  },
  {
    id: "m-rec-4",
    title: "Toy Story 5",
    originalTitle: "Toy Story 5",
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/0/08/Toy_Story_5_poster.jpg/250px-Toy_Story_5_poster.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/p5ozvmdgsmbWe0H8Xk7Rc8SCwAB.jpg",
    synopsis: "Woody, Buzz Lightyear y la pandilla regresan en una aventura inédita donde los juguetes enfrentan la era digital y la fascinación de los niños por la tecnología moderna.",
    duration: "105 min",
    rating: "TE",
    genre: ["Animación", "Aventura", "Familiar"],
    score: 4.8,
    releaseYear: 2026,
    isFeatured: false,
    isTrending: true,
    isRecentRelease: true,
    roomTypes: ["3D", "2D", "VIP"],
    languages: ["Doblada", "Español"],
    price: 8500,
    showtimesByBranch: {
      "b1": [
        { id: "st-ts1", time: "11:30", format: "3D", lang: "Doblada", screen: "Sala 3D Master" },
        { id: "st-ts2", time: "13:30", format: "3D", lang: "Doblada", screen: "Sala 3D Master" },
        { id: "st-ts3", time: "15:45", format: "2D", lang: "Doblada", screen: "Sala 2" },
        { id: "st-ts4", time: "18:00", format: "2D", lang: "Doblada", screen: "Sala 2" },
      ],
      "b2": [
        { id: "st-ts5", time: "12:15", format: "3D", lang: "Doblada", screen: "Sala 1" },
        { id: "st-ts6", time: "14:15", format: "3D", lang: "Doblada", screen: "Sala 1" },
        { id: "st-ts7", time: "16:30", format: "2D", lang: "Doblada", screen: "Sala 1" },
      ],
      "b3": [
        { id: "st-ts8", time: "13:00", format: "2D", lang: "Doblada", screen: "Sala 3" },
        { id: "st-ts9", time: "15:00", format: "2D", lang: "Doblada", screen: "Sala 3" },
        { id: "st-ts10", time: "17:15", format: "3D", lang: "Doblada", screen: "Sala 1" },
      ]
    }
  }
];
