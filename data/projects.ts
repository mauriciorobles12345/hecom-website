export type ProjectCategory = "comercial" | "residencial" | "industrial";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  client?: string;
  area: string;
  duration: string;
  location: string;
  description: string;
  image: string;
  gallery?: string[];
  challenges?: string;
  solutions?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "walmart-san-andres",
    title: "Tienda Walmart San Andrés Cholula",
    category: "comercial",
    client: "Walmart de México",
    area: "4,200 m²",
    duration: "8 meses",
    location: "San Andrés Cholula, Puebla",
    description:
      "Construcción integral de tienda de conveniencia de formato grande, incluyendo estacionamiento, instalaciones especiales y acabados de alto nivel conforme a estándares corporativos de la cadena.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
    featured: true,
  },
  {
    id: "oxxo-angelopolis",
    title: "Red de Tiendas OXXO — Puebla Angelópolis",
    category: "comercial",
    client: "FEMSA / OXXO",
    area: "320 m² c/u",
    duration: "3 meses c/u",
    location: "Angelópolis, Puebla",
    description:
      "Construcción de 6 tiendas OXXO simultáneas en la zona Angelópolis bajo formato estándar corporativo. Coordinación logística y cumplimiento de tiempos estrictos de apertura.",
    image:
      "https://images.unsplash.com/photo-1567336273898-ebbf9eb4e054?w=800&q=80",
    featured: true,
  },
  {
    id: "elektra-centro",
    title: "Sucursal Elektra Centro Histórico",
    category: "comercial",
    client: "Grupo Elektra",
    area: "980 m²",
    duration: "5 meses",
    location: "Centro Histórico, Puebla",
    description:
      "Remodelación integral y adecuación de local comercial en zona patrimonial, cumpliendo normativas INAH y estándares corporativos de Grupo Elektra.",
    image:
      "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80",
    featured: true,
  },
  {
    id: "liverpool-forum",
    title: "Área de Expansión Liverpool Forum Puebla",
    category: "comercial",
    client: "Liverpool",
    area: "6,800 m²",
    duration: "14 meses",
    location: "Forum Puebla, Puebla",
    description:
      "Ampliación y remodelación de área de ventas con nuevas instalaciones MEP, sistemas de climatización, iluminación LED y acabados premium acordes a la imagen corporativa.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    featured: true,
  },
  {
    id: "residencial-vistas",
    title: "Residencial Vistas del Volcán",
    category: "residencial",
    client: "Privado",
    area: "780 m²",
    duration: "18 meses",
    location: "San Pedro Cholula, Puebla",
    description:
      "Casa habitación de lujo con 5 recámaras, área de entretenimiento, alberca y jardín. Diseño contemporáneo con materiales de primera calidad y domótica integrada.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    featured: true,
  },
  {
    id: "nave-industrial-cuautlancingo",
    title: "Nave Industrial Parque Finsa Cuautlancingo",
    category: "industrial",
    client: "Empresa automotriz",
    area: "12,000 m²",
    duration: "10 meses",
    location: "Cuautlancingo, Puebla",
    description:
      "Nave industrial de clase A con claro libre de 12m, piso de concreto de alta resistencia, instalaciones eléctricas para proceso productivo y oficinas administrativas integradas.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    featured: true,
  },
  {
    id: "desarrollo-casas-san-andres",
    title: "Desarrollo Habitacional San Andrés",
    category: "residencial",
    client: "Desarrolladora privada",
    area: "180 m² c/u",
    duration: "20 meses",
    location: "San Andrés Cholula, Puebla",
    description:
      "Desarrollo de 24 viviendas de nivel medio-residencial con áreas comunes, seguridad perimetral y acabados de calidad superior.",
    image:
      "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?w=800&q=80",
  },
  {
    id: "bodega-logistica-tlaxcala",
    title: "Centro de Distribución Logística Tlaxcala",
    category: "industrial",
    client: "Operador logístico",
    area: "8,500 m²",
    duration: "9 meses",
    location: "Tlaxcala, Tlaxcala",
    description:
      "Almacén de distribución con andenes de carga, zona de cross-docking, office, sistemas contra incendio y certificación de seguridad industrial.",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
  },
  {
    id: "restaurante-grupo-sanborns",
    title: "Restaurante Sanborns Angelópolis",
    category: "comercial",
    client: "Grupo Sanborns",
    area: "1,400 m²",
    duration: "7 meses",
    location: "Angelópolis, Puebla",
    description:
      "Construcción de restaurante-bar con cocinas industriales, salones de eventos, terraza exterior y toda la instalación de gas, eléctrica y agua conforme a normativas sanitarias.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
  },
  {
    id: "casa-residencial-lomas",
    title: "Casa Residencial Lomas de Angelópolis",
    category: "residencial",
    client: "Privado",
    area: "520 m²",
    duration: "14 meses",
    location: "Lomas de Angelópolis, Puebla",
    description:
      "Residencia de lujo con 4 recámaras en suite, biblioteca, cine en casa, alberca infinity y terraza con vista panorámica al Popocatépetl.",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
  },
  {
    id: "planta-manufactura-huejotzingo",
    title: "Planta de Manufactura Huejotzingo",
    category: "industrial",
    client: "Empresa manufacturera",
    area: "5,200 m²",
    duration: "11 meses",
    location: "Huejotzingo, Puebla",
    description:
      "Planta de manufactura ligera con oficinas, laboratorio de calidad, comedor industrial y sistema de tratamiento de aguas residuales.",
    image:
      "https://images.unsplash.com/photo-1565008576549-57569a49371d?w=800&q=80",
  },
  {
    id: "oficinas-corporativas-mivida",
    title: "Oficinas Corporativas Mi Vida Seguros",
    category: "comercial",
    client: "Mi Vida Seguros",
    area: "2,100 m²",
    duration: "6 meses",
    location: "Reserva Territorial Atlixcáyotl, Puebla",
    description:
      "Edificio de oficinas de 3 niveles con estacionamiento subterráneo, lobby representativo, salas de juntas ejecutivas y áreas colaborativas de diseño contemporáneo.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
