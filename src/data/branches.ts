export interface Branch {
  id: string;
  name: string;
  shortName: string;
  address: string;
  city: string;
  image: string;
  screens: number;
  phone: string;
  hours: string;
  amenities: {
    name: string;
    icon: string; // lucide icon identifier
    description: string;
  }[];
  mapCoordinates: { x: number; y: number }; // percentage coordinates for interactive SVG mini map
}

export const BRANCHES: Branch[] = [
  {
    id: "b1",
    name: "CineFlix Centro Premium",
    shortName: "Centro Premium",
    address: "Av. Corrientes 1245, Centro Cívico",
    city: "Ciudad Central",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800&auto=format&fit=crop",
    screens: 12,
    phone: "+54 11 4555-0100",
    hours: "Lun - Dom: 11:00 AM - 01:30 AM",
    amenities: [
      { name: "Sala IMAX Laser 4K", icon: "Tv", description: "Pantalla gigante gigante de 24 metros con contraste ultra claro." },
      { name: "Salas 4DX Motion", icon: "Sparkles", description: "Asientos robóticos con movimiento, viento, agua, niebla y olores." },
      { name: "Dolby Atmos 360°", icon: "Volume2", description: "Inmersión sonora multidimensional con parlantes cenitales." },
      { name: "VIP Lounge Bar", icon: "Coffee", description: "Atención a la butaca con menú gourmet y coctelería de autor." },
    ],
    mapCoordinates: { x: 38, y: 45 }
  },
  {
    id: "b2",
    name: "CineFlix Norte Shopping",
    shortName: "Norte Shopping",
    address: "Av. Libertador 8900, Mall Plaza Norte",
    city: "Zona Norte",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=800&auto=format&fit=crop",
    screens: 8,
    phone: "+54 11 4555-0200",
    hours: "Lun - Dom: 12:00 PM - 00:30 AM",
    amenities: [
      { name: "Salas 3D Master", icon: "Glasses", description: "Proyección con anteojos ligeros pasivos y máxima definición." },
      { name: "Candy Bar Gourmet", icon: "Popcorn", description: "Pochoclos aromatizados, nachos artesanales y golosinas importadas." },
      { name: "Parking Exclusivo", icon: "Car", description: "Estacionamiento gratuito por 3 horas presentando tu entrada." },
    ],
    mapCoordinates: { x: 62, y: 30 }
  },
  {
    id: "b3",
    name: "CineFlix Sur Galleria",
    shortName: "Sur Galleria",
    address: "Bulevar Las Heras 340, San Telmo",
    city: "Distrito Sur",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop",
    screens: 10,
    phone: "+54 11 4555-0300",
    hours: "Lun - Dom: 12:30 PM - 01:00 AM",
    amenities: [
      { name: "Salas D-BOX", icon: "Armchair", description: "Butacas sincronizadas milimétricamente con el movimiento de la película." },
      { name: "Salas VIP Reclinables", icon: "Sliders", description: "Butacas individuales de cuero 100% reclinables con apoya pies." },
      { name: "Acceso Accesible 100%", icon: "Accessibility", description: "Diseño inclusivo para sillas de ruedas y asistencia auditiva." },
    ],
    mapCoordinates: { x: 50, y: 70 }
  }
];
