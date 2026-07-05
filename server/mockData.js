export const categories = [
  'Engine Parts',
  'Exhaust Systems',
  'Lights & LED Accessories',
  'Tires & Wheels',
  'Body Kits',
  'Brake Systems',
  'Oil & Service Products',
  'Helmets & Riding Gear',
];

export const products = [
  {
    id: 'prod-1',
    name: 'Racing Exhaust System',
    price: 240000,
    discountPrice: 199000,
    category: 'Exhaust Systems',
    brand: 'Akrapovic',
    compatibleModels: ['CBR 1000RR', 'GSX-R1000'],
    description: 'Premium dual-exit performance exhaust with a deep growl and lightweight titanium shell.',
    images: [
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=900&q=80',
    ],
    stock: 12,
    popularity: 94,
    createdAt: Date.now() - 100000,
    reviews: 48,
  },
  {
    id: 'prod-2',
    name: 'LED Headlight Kit',
    price: 160000,
    discountPrice: 129000,
    category: 'Lights & LED Accessories',
    brand: 'Motec',
    compatibleModels: ['Ninja 300', 'Yamaha R15'],
    description: 'Ultra-bright LED projector headlamps for improved visibility and aggressive style.',
    images: [
      'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=900&q=80',
    ],
    stock: 20,
    popularity: 88,
    createdAt: Date.now() - 200000,
    reviews: 31,
  },
  {
    id: 'prod-3',
    name: 'Carbon Fiber Body Kit',
    price: 320000,
    discountPrice: 279000,
    category: 'Body Kits',
    brand: 'BMC',
    compatibleModels: ['MT-09', 'CBR 600RR'],
    description: 'Race-inspired carbon fiber body panels for track-ready aesthetics and reduced weight.',
    images: [
      'https://images.unsplash.com/photo-1558981001-1995369a39cd?auto=format&fit=crop&w=900&q=80',
    ],
    stock: 7,
    popularity: 91,
    createdAt: Date.now() - 300000,
    reviews: 27,
  },
  {
    id: 'prod-4',
    name: 'Sport Brake Pad Set',
    price: 18000,
    discountPrice: 14900,
    category: 'Brake Systems',
    brand: 'Brembo',
    compatibleModels: ['Royal Enfield Hunter', 'Apache RTR'],
    description: 'High-performance pad set built for sharp stopping power and consistent heat resistance.',
    images: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80',
    ],
    stock: 35,
    popularity: 83,
    createdAt: Date.now() - 400000,
    reviews: 19,
  },
];

export const testimonials = [
  {
    name: 'Nisal Perera',
    role: 'Rider',
    quote: 'The product quality and fast delivery made my build feel premium.',
  },
  {
    name: 'Dulaj Silva',
    role: 'Modification Enthusiast',
    quote: 'I found rare parts and the team even helped me choose the perfect setup.',
  },
];

export const gallery = [
  { title: 'Aggressive Street Build', image: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=900&q=80' },
  { title: 'Track Day Upgrade', image: 'https://images.unsplash.com/photo-1558981001-1995369a39cd?auto=format&fit=crop&w=900&q=80' },
  { title: 'Night Ride Lighting', image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80' },
];
