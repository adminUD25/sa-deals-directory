
import { Business } from './types';

export const CATEGORIES = [
  "Cafes & Restaurants",
  "Retail & Shopping",
  "Health & Wellness",
  "Art & Culture",
  "Trades & Services",
  "Wineries & Breweries",
  "Tourism & Accommodation"
];

export const INITIAL_BUSINESSES: Business[] = [
  {
    id: '1',
    name: 'Glenelg Gelato',
    address: '1 Colley Terrace, Glenelg SA 5045',
    category: 'Cafes & Restaurants',
    specials: 'Two-for-one scoops every Tuesday!',
    description: 'Serving authentic Italian gelato with a seaside view. A perfect treat for a sunny day at Glenelg.',
    website: 'https://www.example.com',
    offerLink: 'https://www.example.com/offer',
    status: 'approved',
  },
  {
    id: '2',
    name: 'Norwood Book Nook',
    address: '155 The Parade, Norwood SA 5067',
    category: 'Retail & Shopping',
    specials: '15% off for all new customers.',
    description: 'A cozy, independent bookstore in the heart of Norwood. Discover your next favorite read with us.',
    status: 'approved',
  },
  {
    id: '3',
    name: 'Barossa Valley Wine Tours',
    address: '27 Tanunda Rd, Nuriootpa SA 5355',
    category: 'Wineries & Breweries',
    specials: 'Book a full-day tour and get a free cheese platter.',
    description: 'Experience the best of the Barossa Valley with our guided wine tours. We visit renowned cellars and hidden gems.',
    website: 'https://www.example.com',
    status: 'approved',
  },
  {
    id: '4',
    name: 'The Mindful Studio',
    address: 'Level 1, 89 Pirie St, Adelaide SA 5000',
    category: 'Health & Wellness',
    specials: '',
    description: 'A peaceful inner-city sanctuary offering yoga and meditation classes for all skill levels.',
    status: 'pending',
  },
];