const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./models/Product');

const products = [
  {
    name: 'Bamboo Essentials Kit',
    description: 'A complete eco-friendly starter kit with bamboo toothbrush, comb, and cutlery set.',
    coinsRequired: 450,
    stock: 50,
    category: 'Daily Essentials',
    image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400',
    isFeatured: true,
    impactDetails: ['Saves 3 plastic items per month', 'Biodegradable within 6 months'],
  },
  {
    name: 'Glass Hydro Flask',
    description: 'Premium borosilicate glass water bottle. BPA-free, 700ml capacity.',
    coinsRequired: 380,
    stock: 80,
    category: 'Daily Essentials',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
    isFeatured: false,
    impactDetails: ['Replaces 500+ plastic bottles/year', 'Zero chemical leaching'],
  },
  {
    name: 'Recycled Tote Bag',
    description: 'Sturdy tote bag made from 100% recycled PET bottles. Washable & reusable.',
    coinsRequired: 300,
    stock: 120,
    category: 'Eco Products',
    image: 'https://images.unsplash.com/photo-1591373032377-29fa9e4f20e5?w=400',
    isFeatured: false,
    impactDetails: ['Made from 12 recycled bottles', 'Supports local artisans'],
  },
  {
    name: 'Silicone Stasher',
    description: 'Reusable silicone storage bags in 3 sizes. Microwave and freezer safe.',
    coinsRequired: 480,
    stock: 60,
    category: 'Eco Products',
    image: 'https://images.unsplash.com/photo-1585664811087-47f65abbad64?w=400',
    isFeatured: false,
    impactDetails: ['Replaces 1000+ ziplock bags', 'Platinum food-grade silicone'],
  },
  {
    name: 'Cork Yoga Mat',
    description: 'Natural cork and rubber yoga mat. Anti-microbial, non-toxic, biodegradable.',
    coinsRequired: 500,
    stock: 30,
    category: 'Eco Products',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400',
    isFeatured: false,
    impactDetails: ['Cork harvested sustainably', 'No toxic foams or glues'],
  },
  {
    name: 'Solar Power Bank',
    description: '20000mAh solar-powered portable charger. Waterproof, dual USB output.',
    coinsRequired: 1200,
    stock: 25,
    category: 'Eco Products',
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400',
    isFeatured: true,
    impactDetails: ['Charges via solar panel', 'Reduces grid electricity usage'],
  },
  {
    name: 'Recycled Bamboo Flask',
    description: 'Hand-crafted from 100% post-consumer bamboo and recycled steel. Keeps drinks cold 34hrs.',
    coinsRequired: 350,
    stock: 45,
    category: 'Daily Essentials',
    image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400',
    isFeatured: false,
    impactDetails: ['Ocean Plastic Recovery', 'Supports Mumbai recycling cooperatives'],
  },
  {
    name: 'Cotton Produce Bags',
    description: 'Set of 6 organic cotton mesh bags for fruits and vegetables. Zero-waste grocery shopping.',
    coinsRequired: 120,
    stock: 200,
    category: 'Daily Essentials',
    image: 'https://images.unsplash.com/photo-1611735341450-74d61e660ad2?w=400',
    isFeatured: false,
    impactDetails: ['100% GOTS certified cotton', 'Machine washable'],
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log(`✅ Seeded ${products.length} products`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
};

seed();
