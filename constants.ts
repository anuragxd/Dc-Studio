
import { Project, ProjectSector, ProjectStyle, JournalEntry, Service, Testimonial } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'DMI Global Facility',
    slug: 'dmi-offices-noida',
    sector: ProjectSector.Corporate,
    style: ProjectStyle.Modern,
    size: 45000,
    location: 'Noida, India',
    year: 2023,
    architect: 'Devarshi Chakrabarti',
    contractor: 'DC Studio Build',
    thumbnail: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&q=80&w=1600'
    ],
    narrative: 'A crown jewel among DMI’s global facilities, the Noida office is a testament to DC Studio’s commitment to "super attention to detail." The design prioritizes world-class functionality and employee well-being, featuring bespoke acoustic solutions and an integrated lighting system that mimics natural circadian rhythms. The space transitions seamlessly from high-focus zones to collaborative social hubs, reflecting DMI’s high-growth tech culture.',
    brands: ['Herman Miller', 'Steelcase', 'Lutron', 'Framery']
  },
  {
    id: '2',
    title: 'NIIT Tech Hub',
    slug: 'niit-tech-hub',
    sector: ProjectSector.Corporate,
    style: ProjectStyle.Industrial,
    size: 65000,
    location: 'Gurugram, India',
    year: 2024,
    architect: 'Devarshi Chakrabarti',
    contractor: 'Urban Form Ltd.',
    thumbnail: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=1600'
    ],
    narrative: 'NIIT’s tech hub in Gurugram presented a challenge in spatial optimization. Our strategy involved creating a "vertical village" concept that breaks down a massive floor plate into intimate neighborhoods. Exposed ceilings and polished concrete floors provide a raw, industrial backdrop to the vibrant, brand-aligned collaborative spaces. The result is an environment that fosters innovation and enterprise synthesis.',
    brands: ['Muuto', 'Buzzispace', 'Davis Furniture']
  },
  {
    id: '3',
    title: 'Huawei Research Center',
    slug: 'huawei-innovation',
    sector: ProjectSector.Corporate,
    style: ProjectStyle.AvantGarde,
    size: 120000,
    location: 'Bangalore, India',
    year: 2022,
    architect: 'Devarshi Chakrabarti',
    contractor: 'Eco-Structures',
    thumbnail: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600'
    ],
    narrative: 'Successively larger and more ambitious, our work for Huawei culminated in this Bangalore Research Center. The project highlights our ability to deliver at scale without compromising on bespoke design elements. High-tech labs are integrated with fluid open offices, using parametric design principles to create an avant-garde aesthetic that mirrors Huawei’s position at the cutting edge of telecommunications.',
    brands: ['B&B Italia', 'Knoll', 'Pedrali']
  },
  {
    id: '4',
    title: 'AON Headquarters',
    slug: 'aon-headquarters',
    sector: ProjectSector.Corporate,
    style: ProjectStyle.Minimalist,
    size: 85000,
    location: 'Delhi, India',
    year: 2023,
    architect: 'Devarshi Chakrabarti',
    contractor: 'DC Studio',
    thumbnail: 'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1600'
    ],
    narrative: 'For AON, DC Studio crafted a masterclass in corporate elegance and spatial optimization. The design language is strictly minimalist, emphasizing natural light and clean geometric lines. The executive floor features hand-selected marble and dark walnut veneers, providing a sophisticated atmosphere for high-level decision-making while maintaining an approachable, modern feel.',
    brands: ['Maruni', 'Karimoku', 'Hightower']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    author: 'Manish Gupta',
    company: 'AON',
    quote: 'I can confidently recommend DC Studio based on our experience working with them. They provided creative solutions to maximize our limited space and delivered a design that exceeded our expectations.'
  },
  {
    id: '2',
    author: 'Rajeev Christopher',
    company: 'Publicis Sapient',
    quote: 'Working with DC Studio was a collaborative and enjoyable experience from start to finish. They took the time to understand our goals and delivered a customized design.'
  },
  {
    id: '3',
    author: 'Rajnish Kapur',
    company: 'DMI',
    quote: 'The designs, aesthetics, functionality, innovation, and execution with super attention to detail were incredible and truly world-class. Very highly recommended.'
  }
];

export const JOURNAL: JournalEntry[] = [
  {
    id: 'j1',
    title: 'The Future of Hybrid Work',
    date: 'March 14, 2024',
    category: 'Workplace Strategy',
    excerpt: 'How the physical office is evolving into a destination for collaboration rather than just a place to sit.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800'
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Interior Planning and Design',
    description: 'Transforming ordinary spaces into unforgettable, memorable places through meticulous attention to detail and human-centric design.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's2',
    title: 'Workspace Strategy',
    description: 'Developing environments for high-growth enterprises that foster innovation, culture, and long-term synthesis.',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's3',
    title: 'Architecture Design',
    description: 'Where innovation meets elegance in the practice of architecture, focusing on structural integrity and aesthetic longevity.',
    image: 'https://images.unsplash.com/photo-1503387762-592dee58c160?auto=format&fit=crop&q=80&w=800'
  }
];
