import { ProductCategory, PromoCode } from '../types';

export interface CategoryInfo {
  id: ProductCategory;
  label: string;
  bnLabel: string;
  iconName: string;
  description: string;
  featuredCount: number;
}

export const CATEGORIES: CategoryInfo[] = [
  { id: 'all', label: 'All Tech', bnLabel: 'সকল গ্যাজেট', iconName: 'Layers', description: 'Browse our entire flagship inventory', featuredCount: 16 },
  { id: 'laptops', label: 'Laptops & Workstations', bnLabel: 'ল্যাপটপ ও ম্যাকবুক', iconName: 'Laptop', description: 'M4 MacBooks, ROG Gaming, OLED Ultrabooks', featuredCount: 4 },
  { id: 'smartphones', label: 'Smartphones & Flagships', bnLabel: 'স্মার্টফোন ও ফ্ল্যাগশিপ', iconName: 'Smartphone', description: 'Galaxy S25 Ultra, iPhone 16 Pro Max & Foldables', featuredCount: 3 },
  { id: 'audio', label: 'Audio & Acoustics', bnLabel: 'অডিও ও হেডফোন', iconName: 'Headphones', description: 'Sony ANC, Bose Spatial, Studio Monitors', featuredCount: 2 },
  { id: 'gaming', label: 'Gaming & Handhelds', bnLabel: 'গেমিং গিয়ার ও কনসোল', iconName: 'Gamepad2', description: 'Steam Deck OLED, Dual-Hz Displays, Esports Mice', featuredCount: 3 },
  { id: 'wearables', label: 'Smart Wearables', bnLabel: 'স্মার্ট ওয়াচ ও ওয়্যারেবল', iconName: 'Watch', description: 'Apple Watch Ultra, Titanium GPS trackers', featuredCount: 1 },
  { id: 'components', label: 'PC Hardware & GPUs', bnLabel: 'পিসি কম্পোনেন্টস ও জিপিইউ', iconName: 'Cpu', description: 'RTX 5090, Gen 5 NVMe SSDs, Custom Cooling', featuredCount: 2 },
  { id: 'smarthome', label: 'Drones & Smart Tech', bnLabel: 'ড্রোন ও স্মার্ট ডিভাইস', iconName: 'Plane', description: 'DJI 4K HDR Drones, Smart Hubs & Robotics', featuredCount: 1 },
  { id: 'accessories', label: 'Accessories & Power', bnLabel: 'অ্যাক্সেসরিজ ও পাওয়ার', iconName: 'Keyboard', description: 'Mechanical Keyboards, 140W GaN Chargers, Flow Mice', featuredCount: 3 },
];

export const PROMO_CODES: PromoCode[] = [
  {
    code: 'TECH2026',
    discountPercent: 15,
    minOrderUsd: 100,
    description: '15% instant discount on orders over $100 / ৳12,000'
  },
  {
    code: 'NEXTECH50',
    discountFixedUsd: 50,
    minOrderUsd: 300,
    description: '$50 flat discount on flagship orders over $300'
  },
  {
    code: 'FREESHIP',
    freeShipping: true,
    description: 'Free express doorstep delivery across all regions'
  },
  {
    code: 'GAMER',
    discountPercent: 10,
    minOrderUsd: 50,
    description: '10% discount on gaming peripherals and consoles'
  }
];

export const BRANDS = [
  'Apple',
  'Samsung',
  'Sony',
  'Asus',
  'NVIDIA',
  'Bose',
  'DJI',
  'Valve',
  'Razer',
  'Keychron',
  'Logitech',
  'LG',
  'Anker'
];

export const USD_TO_BDT_RATE = 122; // 1 USD = 122 BDT
