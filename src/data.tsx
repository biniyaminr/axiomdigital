export interface Project {
  id: number;
  title: string;
  category: string;
  location: string;
  image: string;
  description: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Simama Kaffe",
    category: "Coffee",
    location: "Norway",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80",
    description: "Brand identity and packaging for an international distributor."
  },
  {
    id: 2,
    title: "Agape Roof Cleaning",
    category: "Tech",
    location: "USA",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
    description: "Full-stack web development for a US service business."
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
    category: "Tech",
    location: "Ethiopia",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80",
    description: "Academic publishing platform for higher education."
  },
  {
    id: 5,
    title: "Halada",
    category: "Media",
    location: "Ethiopia",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
    description: "Social media retention strategy and brand management."
  },
  {
    id: 6,
    title: "True Praise Sound",
    category: "Media",
    location: "Ethiopia",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80",
    description: "Audio visual identity for a production studio."
  },
  {
    id: 7,
    title: "Tarik Chronicles",
    category: "Media",
    location: "Digital",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80",
    description: "Historical storytelling platform."
  }
];

export const clients = [
  "Simama (Norway)",
  "Agape (USA)",
  "Sheko (Ethiopia)",
  "Kesh Kesh (Kenya)",
  "EvaSUE",
  "Mission 180"
];
