
export enum ResourceType {
  TEMPLATE = 'Template',
  COMPONENT = 'Component',
  ASSET = 'Asset',
  TUTORIAL = 'Tutorial'
}

export enum Category {
  LANDING_PAGE = 'Landing Page',
  DASHBOARD = 'Dashboard',
  E_COMMERCE = 'E-Commerce',
  PORTFOLIO = 'Portfolio',
  NAVIGATION = 'Navigation',
  FORMS = 'Forms',
  DATA_DISPLAY = 'Data Display',
  ICONS = 'Icons',
  ILLUSTRATIONS = 'Illustrations'
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: ResourceType;
  category: Category;
  thumbnail: string;
  author: string;
  isPremium: boolean;
  price?: number;
  tags: string[];
  code?: string;
}

export interface User {
  name: string;
  email: string;
  favorites: string[];
}
