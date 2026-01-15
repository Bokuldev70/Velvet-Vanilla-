
import { Product, UserReview } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Midnight Truffle Cake',
    description: 'Rich 70% dark chocolate layers with a velvet ganache finish.',
    price: 34.99,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800',
    featured: true
  },
  {
    id: '2',
    name: 'Madagascar Vanilla Bean',
    description: 'Slow-churned cream infused with premium vanilla pods.',
    price: 12.50,
    category: 'Ice Cream',
    image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&q=80&w=800',
    featured: true
  },
  {
    id: '3',
    name: 'Artisan Bonbon Collection',
    description: 'Hand-painted chocolates with seasonal fruit infusions.',
    price: 28.00,
    category: 'Chocolate',
    image: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&q=80&w=800',
    featured: true
  },
  {
    id: '4',
    name: 'Sicilian Pistachio Pint',
    description: 'Roasted Bronte pistachios folded into silken cream.',
    price: 14.00,
    category: 'Ice Cream',
    image: 'https://images.unsplash.com/photo-1501443762994-82bd5dabb89a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '5',
    name: 'Raspberry Macaron Tower',
    description: 'Delicate almond shells with fresh raspberry buttercream.',
    price: 45.00,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '6',
    name: 'Grand Celebration Box',
    description: 'A curated selection of our best-selling sweets.',
    price: 85.00,
    category: 'Gift Boxes',
    image: 'https://images.unsplash.com/photo-1544487079-15893d835534?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '7',
    name: 'Salted Caramel Tart',
    description: 'Buttery shortcrust with gooey caramel and sea salt flakes.',
    price: 6.50,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '8',
    name: 'Dark Chili Bark',
    description: 'Intense dark chocolate with a hint of chipotle heat.',
    price: 9.99,
    category: 'Chocolate',
    image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&q=80&w=800'
  }
];

export const REVIEWS: UserReview[] = [
  {
    id: 'r1',
    name: 'Sarah Jenkins',
    rating: 5,
    comment: 'The Midnight Truffle Cake was the highlight of our anniversary. Absolutely divine!',
    avatar: 'https://picsum.photos/id/64/100/100'
  },
  {
    id: 'r2',
    name: 'Marcus Thorne',
    rating: 5,
    comment: 'Best ice cream in the city. The Pistachio flavor is actually authentic.',
    avatar: 'https://picsum.photos/id/91/100/100'
  }
];
