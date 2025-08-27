import type { IconName } from '@/components/dynamic-icon';

export interface App {
  name: string;
  description: string;
  category: string;
  icon: IconName;
}

export interface Industry {
  name: string;
  description: string;
  icon: IconName;
}

export const apps: App[] = [
  {
    name: 'Sales Unicorn',
    description: 'Magical CRM to grow your customer relationships and track leads.',
    category: 'Sales',
    icon: 'Sparkles',
  },
  {
    name: 'Inventory Dragon',
    description: 'Breathe fire into your supply chain with powerful inventory management.',
    category: 'Operations',
    icon: 'Container',
  },
  {
    name: 'Accounting Gnome',
    description: 'Reliable and detailed accounting, managed by the experts of the earth.',
    category: 'Finance',
    icon: 'Banknote',
  },
  {
    name: 'Project Phoenix',
    description: 'Rise from the ashes of chaotic projects with robust planning tools.',
    category: 'Services',
    icon: 'KanbanSquare',
  },
  {
    name: 'Marketing Pixie',
    description: 'Spread your message with a touch of pixie dust and automated campaigns.',
    category: 'Marketing',
    icon: 'Megaphone',
  },
  {
    name: 'Website Wizard',
    description: 'Conjure beautiful, fast, and responsive websites with no code.',
    category: 'Website',
    icon: 'LayoutTemplate',
  },
  {
    name: 'HR Griffin',
    description: 'Soar above HR challenges with integrated employee management.',
    category: 'Human Resources',
    icon: 'Users',
  },
  {
    name: 'Manufacturing Golem',
    description: 'Build your products with the strength and precision of a golem.',
    category: 'Operations',
    icon: 'Factory',
  },
];

export const industries: Industry[] = [
  {
    name: 'Retail & Commerce',
    description: 'Unified commerce, from point of sale to e-commerce website.',
    icon: 'ShoppingBag',
  },
  {
    name: 'Manufacturing',
    description: 'Manage your production lines, Bill of Materials, and supply chain.',
    icon: 'Factory',
  },
  {
    name: 'Professional Services',
    description: 'Manage projects, bill time, and track profitability for your firm.',
    icon: 'Briefcase',
  },
  {
    name: 'Restaurants',
    description: 'From reservations to billing, a full suite for your restaurant.',
    icon: 'ConciergeBell',
  },
  {
    name: 'Non-Profits',
    description: 'Manage donations, members, and your mission with dedicated tools.',
    icon: 'HeartHandshake',
  },
  {
    name: 'Consulting',
    description: 'Client management, project billing, and knowledge bases for consultants.',
    icon: 'Presentation',
  },
  {
    name: 'Digital Agencies',
    description: 'A complete toolset for marketing, sales, and project management.',
    icon: 'PenTool',
  },
  {
    name: 'Startups',
    description: 'Lean and agile tools to help your new venture grow and succeed.',
    icon: 'Rocket',
  },
];
