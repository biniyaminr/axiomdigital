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
    title: "UniAutoApp (SaaS Marketing & Growth)",
    category: "SaaS",
    location: "Global",
    image: '/images/universityapp/automateyouruniversity.png',
    description: "A high-conversion SaaS platform designed to automate international university and scholarship applications. Built with a focus on growth marketing, featuring an optimized acquisition funnel and AI-driven application tools.",
    gallery: [
      '/images/universityapp/automateyouruniv1.png',
      '/images/universityapp/automateyouruniv2.png',
      '/images/universityapp/automateyouruniv3.png',
      '/images/universityapp/automateyouruniv4.png',
      '/images/universityapp/automateyouruniv5.png',
      '/images/universityapp/automateyouruniversity.png',

    ],
    liveLink: 'https://university-automation-app.vercel.app/'
  },
  {
    id: 2,
    title: "Blockchain Bible App",
    category: "Web3",
    location: "Global",
    image: '/images/AmharicBible/bible1.png',
    description: "A modern, Web3-integrated mobile application exploring biblical texts through blockchain technology.",
    gallery: [
      'images/AmharicBible/bible1.png',
      '/images/AmharicBible/bible2.png',
      '/images/AmharicBible/bible3.png',
      '/images/AmharicBible/bible4.png',
      '/images/AmharicBible/bible5.png',
      '/images/AmharicBible/bible6.png',
    ],
    githubLink: 'https://github.com/biniyaminr/axios_bible.git'
  },
  {
    id: 3,
    title: "Suq (International E-Commerce)",
    category: "E-Commerce",
    location: "Global",
    image: '/images/Suq/suq.png',
    description: "[Currently In Development] A large-scale, international e-commerce marketplace built for high performance, seamless user experience, and scalability.",
    gallery: [
      '/images/Suq/suq1.png',
      '/images/Suq/suq2.png',
      '/images/Suq/suq.png',
      '/images/Suq/suq4.png',
    ],
    liveLink: '#'
  },
  {
    id: 5,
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
    image: '/images/truepraise/1.png',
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
  {
    id: 9,
    title: "Agape Roof Cleaning",
    category: "Tech",
    location: "USA",
    image: "/images/Agape/agape1.png",
    description: "Professional roofing services website.",
    liveLink: 'https://agape-roof-cleaning.netlify.app/',
    githubLink: 'https://github.com/biniyaminr/Agape_roof_cleaning.git',
    gallery: [
      '/images/Agape/agape1.png',
      '/images/Agape/agape2.png',
      '/images/Agape/agape3.png',
      '/images/Agape/agape4.png',
      '/images/Agape/agape5.png'
    ]
  },
  {
    id: 10,
    title: "Sheko Coffee",
    category: "Coffee",
    location: "Global",
    image: "/images/shekoCoffe/sheko1.png",
    description: "Premium coffee brand showcase.",
    liveLink: 'https://www.shekocoffee.com/',
    gallery: [
      '/images/shekoCoffe/sheko1.png',
      '/images/shekoCoffe/sheko2.png',
      '/images/shekoCoffe/sheko3.png',
      '/images/shekoCoffe/sheko4.png',
      '/images/shekoCoffe/sheko5.png'
    ]
  },
  {
    id: 11,
    title: "Mission 180",
    category: "Media",
    location: "Global",
    image: "/images/mission180/mission1.png",
    description: "Media and storytelling platform.",
    liveLink: 'https://mission180.netlify.app/',
    gallery: [
      '/images/mission180/mission1.png',
      '/images/mission180/mission2.png',
      '/images/mission180/mission3.png',
      '/images/mission180/mission4.png',
      '/images/mission180/mission5.png'
    ]
  },
  {
    id: 12,
    title: "Akan Digital",
    category: "Tech",
    location: "Global",
    image: "/images/akanDigital/akand1.png",
    description: "Digital agency portfolio.",
    liveLink: 'https://akandigital.netlify.app/',
    gallery: [
      '/images/akanDigital/akand1.png',
      '/images/akanDigital/akand2.png',
      '/images/akanDigital/akand3.png',
      '/images/akanDigital/akand4.png',
      '/images/akanDigital/akand5.png'
    ]
  },
  {
    id: 13,
    title: "Bluebird Millcreek",
    category: "Tech",
    location: "USA",
    image: "/images/bluebird/blueb1.png",
    description: "Local business website.",
    liveLink: 'https://bluebird-millcreek.netlify.app/',
    gallery: [
      '/images/bluebird/blueb1.png',
      '/images/bluebird/blueb2.png',
      '/images/bluebird/blueb3.png',
      '/images/bluebird/blueb5.png'
    ]
  },
  {
    id: 15,
    title: "Trade Pulse",
    category: "Finance",
    location: "Global",
    image: '/images/traderplus/tradeplusscreen.png',
    description: "A high-performance trading dashboard integrating MetaAPI to handle complex market data and execution metrics. Tech Stack: Next.js, TypeScript, MetaAPI",
    gallery: [
      '/images/traderplus/tradeplusscreen.png',
      '/images/traderplus/tradeplusscreen2.png',
      '/images/traderplus/tradeplusscreen3.png',
      '/images/traderplus/tradeplusscreen4.png',
      '/images/traderplus/tradeplusscreen5.png'
    ],
    liveLink: 'https://trade-plulse.vercel.app'
  },
  {
    id: 16,
    title: "Origin Coffee",
    category: "E-Commerce",
    location: "Global",
    image: '/images/OriginCoffee/orgin1.png',
    description: "A modern, visually engaging web experience built for a coffee brand, featuring streamlined inquiry payloads and smooth user flows. Tech Stack: React, Next.js, Tailwind CSS",
    gallery: [
      '/images/OriginCoffee/orgin1.png',
      '/images/OriginCoffee/origin2.png',
      '/images/OriginCoffee/origin3.png',
      '/images/OriginCoffee/origin4.png',
      '/images/OriginCoffee/origin5.png',
      '/images/OriginCoffee/origin6.png',
      '/images/OriginCoffee/origin7.png',
      '/images/OriginCoffee/origin8.png'
    ],
    liveLink: 'https://origin-coffee-pi.vercel.app'
  },
  {
    id: 17,
    title: "Mobile World Design Prototype",
    category: "UI/UX",
    location: "Global",
    image: '/images/miracle/miracle1.png',
    description: "A comprehensive, high-fidelity UI/UX prototype mapping out the user journey and interface design for a mobile ecosystem. Tech Stack: Figma, UI/UX Design, Prototyping",
    gallery: [
      '/images/miracle/miracle1.png',
      '/images/miracle/miracle2.png',
      '/images/miracle/miracle3.png',
      '/images/miracle/miracle4.png',
      '/images/miracle/miracle5.png'
    ],
    liveLink: 'https://mobile-app-development-website-b6y94tppi-biniyaminrs-projects.vercel.app'
  },
  {
    id: 18,
    title: "Audio Engineering & Production",
    category: "Music Production",
    location: "Global",
    image: '/images/audioEngineering/audio1.png',
    description: "A curated collection of original music production and sound design. This audio expertise complements my visual and development work, allowing for cohesive multimedia experiences. Tech Stack: Sound Design, Audio Mixing, Music Production",
    gallery: [
      '/images/audioEngineering/audio1.png',
      '/images/audioEngineering/audio2.png'
    ],
    liveLink: 'https://soundcloud.com/biniyam-dereje'
  },
  {
    id: 19,
    title: "Herby Box",
    category: "E-Commerce",
    location: "Global",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    description: "A premium herb subscription box brand with a seamless e-commerce experience. Focused on clean UI, conversion-optimized checkout flows, and a lush editorial aesthetic. Tech Stack: React, Tailwind CSS, Stripe",
    liveLink: '#'
  }
];

export const clients = [
  "Simama (Norway)",
  "Agape (USA)",
  "Sheko (Ethiopia)",
  "Kesh Kesh (Kenya)",
  "EvaSUE (Ethiopia)",
  "Mission 180 (Canada)",
  "Origin Coffee (Global)",
  "Bluebird Millcreek (USA)",
  "Akan Digital (Global)",
  "Trade Pulse (Global)"
];

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  text: string;
  service?: string;
  platform: 'Fiverr' | 'Upwork';
  platformLink: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Client from Nigeria 🇳🇬",
    location: "Nigeria",
    text: "It was a great experience working with Biniyam. He did quite a wonderful job!",
    platform: 'Fiverr',
    platformLink: 'https://www.fiverr.com/biniyam1221?public_mode=true'
  },
  {
    id: 2,
    name: "Client from USA 🇺🇸",
    location: "USA",
    text: "Biniyam is a talented Front-end developer and one of the best. Incredible attention to detail.",
    service: "Frontend Development",
    platform: 'Upwork',
    platformLink: 'https://www.upwork.com/freelancers/~01f0830667e3692ae9'
  },
  {
    id: 3,
    name: "Repeat Client",
    location: "Global",
    text: "A very professional person. Highly suggest his services as he is very efficient & understanding.",
    service: "Web Development",
    platform: 'Upwork',
    platformLink: 'https://www.upwork.com/freelancers/~01f0830667e3692ae9'
  }
];
