
import { Resource, ResourceType, Category } from './types';

export const MOCK_RESOURCES: Resource[] = [
  {
    id: '1',
    title: 'Modern SaaS Landing Page',
    description: 'A clean, conversion-focused landing page for your next SaaS project.',
    type: ResourceType.TEMPLATE,
    category: Category.LANDING_PAGE,
    thumbnail: 'https://picsum.photos/seed/saas/800/600',
    author: 'DesignFlow',
    isPremium: true,
    price: 49,
    tags: ['React', 'Tailwind', 'Responsive']
  },
  {
    id: '2',
    title: 'Dark Mode Dashboard',
    description: 'A sophisticated analytics dashboard with customizable charts.',
    type: ResourceType.TEMPLATE,
    category: Category.DASHBOARD,
    thumbnail: 'https://picsum.photos/seed/dash/800/600',
    author: 'UIForge Team',
    isPremium: false,
    tags: ['Next.js', 'Recharts', 'Admin']
  },
  {
    id: '3',
    title: 'Glassmorphic Navbar',
    description: 'Beautiful frosted glass effect navigation component.',
    type: ResourceType.COMPONENT,
    category: Category.NAVIGATION,
    thumbnail: 'https://picsum.photos/seed/nav/800/600',
    author: 'PixelPerfect',
    isPremium: false,
    code: `<nav className="backdrop-blur-md bg-white/30 border border-white/20 p-4 rounded-xl">...</nav>`,
    tags: ['Glassmorphism', 'Navbar']
  },
  {
    id: '4',
    title: 'Geometric Illustration Pack',
    description: '20+ high-quality SVG illustrations for modern web design.',
    type: ResourceType.ASSET,
    category: Category.ILLUSTRATIONS,
    thumbnail: 'https://picsum.photos/seed/illus/800/600',
    author: 'ArtHouse',
    isPremium: true,
    price: 19,
    tags: ['SVG', 'Vector', 'Abstract']
  },
  {
    id: '5',
    title: 'Productivity Portfolio',
    description: 'A minimalist portfolio template for designers and developers.',
    type: ResourceType.TEMPLATE,
    category: Category.PORTFOLIO,
    thumbnail: 'https://picsum.photos/seed/port/800/600',
    author: 'CreativeMind',
    isPremium: false,
    tags: ['Minimalist', 'Creative']
  },
  {
    id: '6',
    title: 'Animated Card Hover',
    description: 'Engaging card component with smooth CSS animations.',
    type: ResourceType.COMPONENT,
    category: Category.DATA_DISPLAY,
    thumbnail: 'https://picsum.photos/seed/card/800/600',
    author: 'DevNinja',
    isPremium: false,
    code: `<div className="group relative ...">...</div>`,
    tags: ['Animation', 'UI']
  }
];

export const CATEGORIES = Object.values(Category);
export const RESOURCE_TYPES = Object.values(ResourceType);
