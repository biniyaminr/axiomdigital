export interface Project {
  id: number;
  title: string;
  category: string;
  location: string;
  image: string;
  description: string;
  gallery?: string[];
  liveLink?: string;
  githubLink?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Simama Kaffe",
    category: "Logistic",
    location: "Norway",
    image: '/images/simamaproject/simamakaffe.png',
    description: "Brand identity and packaging for an international distributor.",
    gallery: [
      '/images/simama-truck.jpg',
      '/images/simamaproject/simamakaffe.png',
      '/images/simamaproject/simamakaffe(1).png',
      '/images/simamaproject/simamaministrybusnesscard.png',
      // '/images/simamaproject/simamaministrylogo.png'
    ]
  },
  {
    id: 2,
    title: "Agape Roof Cleaning",
    category: "Tech",
    location: "USA",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
    description: "Full-stack web development for a US service business.",
    liveLink: 'https://agape-roof-cleaning.netlify.app/',
    githubLink: 'https://github.com/biniyaminr/Agape_roof_cleaning.git'
  },
  {
    id: 3,
    title: "Kesh Kesh Coffee",
    category: "Coffee",
    location: "Kenya",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80",
    description: "Visual assets celebrating the origin of coffee."
  },
  {
    id: 4,
    title: "Melorina Book",
    category: "Media",
    location: "Ethiopia",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80",
    description: "The official digital platform for the acclaimed Ethiopian psychological novel \"Melorina\". A web experience exploring historical narratives and the human struggle for immortality through ancient wisdom.",
    liveLink: 'https://melorinabook.com/'
  },
  {
    id: 5, // Make sure this ID number is unique (in order)
    title: "Halada",
    category: "Growth",
    location: "Ethiopia",
    image: '/images/Halada/versace eros.png',
    description: "Social media retention strategy and brand management.",
    liveLink: 'https://www.instagram.com/halada_collection/',
    gallery: [
      '/images/Halada/blue de channel.png',
      '/images/Halada/dior.png',
      '/images/Halada/myway.png',
      '/images/Halada/versace eros.png'
    ]
  },
  {
    id: 6,
    title: "True Praise Sound",
    category: "Media",
    location: "Ethiopia",
    image:'/images/truepraise/1.png',
    description: "Audio visual identity for a production studio.",
    gallery: [
      '/images/truepraise/1.png',
      '/images/truepraise/2.png',
      '/images/truepraise/3.png',
      '/images/truepraise/4.png',
      '/images/truepraise/5.png',
      '/images/truepraise/6.png',
      '/images/truepraise/7.png'
    ]
  },
  {
    id: 7,
    title: "Tarik Chronicles",
    category: "Media",
    location: "Digital",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80",
    description: "Historical storytelling platform.",
    liveLink: 'https://www.youtube.com/@TarikChronicles'
  },
  {
    id: 8,
    title: "Simama Express",
    category: "Coffee",
    location: "Norway",
    image: '/images/simamaproject/simama_express_logo.png',
    description: "Brand identity and packaging for an international distributor.",
    gallery: [
      '/images/simama-truck.jpg',
      '/images/simamaproject/simamakaffe.png',
      '/images/simamaproject/simamakaffe(1).png',
      '/images/simamaproject/simamaministrybusnesscard.png',
      // '/images/simamaproject/simamaministrylogo.png'
    ]
  },
];

export const clients = [
  "Simama (Norway)",
  "Agape (USA)",
  "Sheko (Ethiopia)",
  "Kesh Kesh (Kenya)",
  "EvaSUE",
  "Mission 180"
];
