import { Product, Order, StatData } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Vital Calm Drops 500mg',
    description: 'Premium organic hemp extract designed to reduce stress and promote relaxation within 30 minutes.',
    price: 49.00,
    category: 'Tinctures',
    rating: 4.8,
    reviews: 142,
    image: 'https://picsum.photos/id/10/400/400',
    benefits: ['Reduces stress', 'Promotes sleep', '100% Organic'],
    ingredients: 'Organic Hemp Extract, MCT Oil, Natural Peppermint Flavor'
  },
  {
    id: '2',
    name: 'Pet Ease Chews',
    description: 'Vet-approved soft chews to help your furry friends stay calm during storms or travel.',
    price: 39.00,
    category: 'Pet',
    rating: 4.9,
    reviews: 89,
    image: 'https://picsum.photos/id/237/400/400',
    isNew: true,
    benefits: ['Vet Approved', 'Bacon Flavor', 'Non-Drowsy'],
    ingredients: 'Chamomile, Valerian Root, Hemp Seed Oil'
  },
  {
    id: '3',
    name: 'Sleep Well Gummies',
    description: 'Berry flavored gummies infused with melatonin and botanicals for deep, restorative sleep.',
    price: 34.00,
    category: 'Gummies',
    rating: 4.7,
    reviews: 210,
    image: 'https://picsum.photos/id/102/400/400',
    benefits: ['Fall asleep faster', 'Wake up refreshed', 'Vegan'],
    ingredients: 'Melatonin, L-Theanine, Elderberry Extract'
  },
  {
    id: '4',
    name: 'Joint Relief Balm',
    description: 'Topical relief for sore muscles and joints, enriched with cooling menthol and arnica.',
    price: 45.00,
    category: 'Tinctures', // Categorized loosely for demo
    rating: 4.6,
    reviews: 55,
    image: 'https://picsum.photos/id/65/400/400',
    benefits: ['Fast acting', 'Non-greasy', 'Deep penetration'],
    ingredients: 'Hemp Extract, Arnica, Menthol, Shea Butter'
  },
  {
    id: '5',
    name: 'Focus Clarity Capsules',
    description: 'Mushroom blend complex to enhance cognitive function and mental clarity without jitters.',
    price: 59.00,
    category: 'Capsules',
    rating: 4.9,
    reviews: 76,
    image: 'https://picsum.photos/id/24/400/400',
    benefits: ['Brain fog reduction', 'Memory support', 'Caffeine free'],
    ingredients: 'Lion\'s Mane, Cordyceps, Reishi'
  },
  {
    id: '6',
    name: 'Pet Joint Support Oil',
    description: 'Liquid formula to support hip and joint mobility in aging dogs and cats.',
    price: 42.00,
    category: 'Pet',
    rating: 4.8,
    reviews: 112,
    image: 'https://picsum.photos/id/169/400/400',
    benefits: ['Mobility support', 'Easy to dose', 'Chicken flavor'],
    ingredients: 'Glucosamine, Chondroitin, Hemp Oil'
  }
];

export const MOCK_ORDERS: Order[] = [
  { id: '#ORD-7782', customer: 'Sarah Jenkins', total: 89.00, status: 'Shipped', date: '2023-10-24' },
  { id: '#ORD-7783', customer: 'Mike Ross', total: 42.00, status: 'Pending', date: '2023-10-25' },
  { id: '#ORD-7784', customer: 'Jessica Pearson', total: 156.50, status: 'Delivered', date: '2023-10-22' },
  { id: '#ORD-7785', customer: 'Louis Litt', total: 39.00, status: 'Shipped', date: '2023-10-24' },
];

export const REVENUE_DATA: StatData[] = [
  { name: 'Jan', value: 45000 },
  { name: 'Feb', value: 52000 },
  { name: 'Mar', value: 49000 },
  { name: 'Apr', value: 63000 },
  { name: 'May', value: 78000 },
  { name: 'Jun', value: 92000 },
];