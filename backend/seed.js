const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const burgers = [
  {
    name: 'Smoky Onion Crunch',
    description: 'Crispy chicken patty, caramelized red onions, fresh lettuce, hummus spread on a toasted brioche bun',
    basePrice: 249,
    image: '/images/menu/1.jpg',
    category: 'burger',
  },
  {
    name: 'Mushroom Swiss Melt',
    description: 'Juicy beef patty, melted Swiss cheese, sautéed mushrooms, fresh lettuce, BBQ drizzle',
    basePrice: 279,
    image: '/images/menu/2.jpg',
    category: 'burger',
  },
  {
    name: 'Classic Cheeseburger',
    description: 'Beef patty, cheddar cheese, red onion rings, ketchup, fresh lettuce on a soft bun',
    basePrice: 229,
    image: '/images/menu/3.jpg',
    category: 'burger',
  },
  {
    name: 'Smash Sauce Special',
    description: 'Smash patty, sesame bun, dripping special sauce, lettuce, red onion — a true classic',
    basePrice: 259,
    image: '/images/menu/4.jpg',
    category: 'burger',
  },
  {
    name: 'Double Smash',
    description: 'Two smash patties, double American cheese, pickles, special sauce, sesame brioche bun',
    basePrice: 319,
    image: '/images/menu/5.jpg',
    category: 'burger',
  },
  {
    name: 'Crispy Chicken',
    description: 'Golden fried chicken, sriracha mayo, fresh lettuce on a toasted sesame bun',
    basePrice: 239,
    image: '/images/menu/6.jpg',
    category: 'burger',
  },
  {
    name: 'Paneer Royale',
    description: 'Grilled paneer tikka, red onion, lettuce, chipotle mayo on a black sesame bun',
    basePrice: 219,
    image: '/images/menu/7.jpg',
    category: 'burger',
  },
  {
    name: 'Nashville Hot Stack',
    description: 'Double stacked crispy fried chicken, coleslaw, pickles, Nashville hot sauce, brioche bun',
    basePrice: 349,
    image: '/images/menu/8.jpg',
    category: 'burger',
  },
  {
    name: 'Backyard BBQ',
    description: 'Beef patty, cheddar, tomato, red onion, fresh lettuce, BBQ sauce — served with fries',
    basePrice: 269,
    image: '/images/menu/9.jpg',
    category: 'burger',
  },
  {
    name: 'Double Cheddar Melt',
    description: 'Two beef patties, double cheddar slices, tomato, lettuce, mustard on a sesame bun',
    basePrice: 299,
    image: '/images/menu/10.jpg',
    category: 'burger',
  },
  {
    name: 'Garden Grill',
    description: 'Grilled veggie patty, melted cheese, tomato, red onion, lettuce, garlic aioli on brioche',
    basePrice: 229,
    image: '/images/menu/11.jpg',
    category: 'burger',
  },
  {
    name: 'The Signature Stack',
    description: 'Double beef patties, guacamole, cheddar, bacon, spinach, red onion — the ultimate stack',
    basePrice: 379,
    image: '/images/menu/12.jpg',
    category: 'burger',
  },
  {
    name: 'Smash Duo',
    description: 'Two smash patties loaded with cheddar, pickles, jalapeños, lettuce on a plain bun',
    basePrice: 329,
    image: '/images/menu/13.jpg',
    category: 'burger',
  },
  {
    name: 'Ranch Bacon Bliss',
    description: 'Spiced beef patty, crispy bacon, ranch drizzle, tomato, lettuce on a toasted brioche',
    basePrice: 309,
    image: '/images/menu/14.jpg',
    category: 'burger',
  },
  {
    name: 'The Minimalist',
    description: 'Single beef patty, fresh tomato, red onion, pesto sauce — clean, simple, delicious',
    basePrice: 199,
    image: '/images/menu/15.jpg',
    category: 'burger',
  },
  {
    name: 'Spicy Inferno',
    description: 'Jalapeño beef patty, pepper jack cheese, sriracha mayo, pickled chillies, toasted bun',
    basePrice: 259,
    image: '/images/menu/16.jpg',
    category: 'burger',
  },
  {
    name: 'Truffle Luxe',
    description: 'Premium beef patty, truffle mayo, arugula, parmesan shavings on a brioche bun',
    basePrice: 399,
    image: '/images/menu/17.jpg',
    category: 'burger',
  },
  {
    name: 'Avocado Dream',
    description: 'Grilled chicken, fresh avocado, tomato, lettuce, lime mayo on a sesame bun',
    basePrice: 269,
    image: '/images/menu/18.jpg',
    category: 'burger',
  },
  {
    name: 'BBQ Bacon Stack',
    description: 'Beef patty, crispy bacon, cheddar, smoky BBQ sauce, onion rings on a brioche bun',
    basePrice: 299,
    image: '/images/menu/19.jpg',
    category: 'burger',
  },
  {
    name: 'The OG Classic',
    description: 'The original — beef patty, American cheese, pickles, mustard, ketchup, soft plain bun',
    basePrice: 189,
    image: '/images/menu/20.jpg',
    category: 'burger',
  },
];

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Product.deleteMany({});
  await Product.insertMany(burgers);
  console.log('✅ Database seeded with', burgers.length, 'burgers!');
  process.exit();
}).catch((err) => {
  console.error('❌ Seed failed:', err.message);
  process.exit(1);
});
