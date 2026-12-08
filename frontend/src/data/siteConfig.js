export const assetUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const siteConfig = {
  restaurantName: 'CORTEX Restaurant',
  locationLabel: 'Mau, Uttar Pradesh, India',
  addressLabel: 'Brahmasthan, Mau, Uttar Pradesh, India',
  mapsQuery: 'CORTEX Restaurant, Mau, Uttar Pradesh, India',
  phone: '',
  whatsappNumber: '',
  orderLinks: {
    zomato: '',
    swiggy: '',
  },
  contentStatus: 'Demo content — please verify with the owner before publishing.',
};

export const menuCategories = {
  vegetarian: {
    label: 'Vegetarian',
    items: [
      { name: 'Cortex Maharaja Thali', price: '₹499' },
      { name: 'Kadhai Paneer', price: '₹349' },
      { name: 'Matar Paneer', price: '₹209 / ₹179', note: 'Full / Half' },
      { name: 'Paneer Butter Masala', price: '₹329 / ₹229', note: 'Full / Half' },
      { name: 'Paneer Do Pyaza', price: '₹309' },
      { name: 'Shahi Paneer', price: '₹349' },
      { name: 'Malai Kofta', price: '₹379' },
      { name: 'Dal Makhani', price: '₹229' },
    ],
  },
  nonVegetarian: {
    label: 'Non-vegetarian',
    items: [
      { name: 'Cortex Signature Mandi', price: '₹1,899', note: 'Order at least 8 hours in advance' },
      { name: 'Cortex Chicken Dum Biryani', price: '₹429 / ₹349', note: 'Full / Half' },
      { name: 'Cortex Mutton Dum Biryani', price: '₹549 / ₹379', note: 'Full / Half' },
      { name: 'Butter Chicken', price: '₹429' },
      { name: 'Kadhai Chicken', price: '₹329' },
      { name: 'Chicken Tikka Masala', price: '₹429' },
      { name: 'Egg Curry', price: '₹149' },
      { name: 'Mutton Rogan Josh', price: '₹549' },
    ],
  },
  fitZone: {
    label: 'Fit Zone',
    items: [
      { name: 'Gym Special Chicken', price: '₹129' },
      { name: 'Grilled Protein Paneer Bowl', price: '₹149' },
      { name: 'Fitness Oats & Honey Bowl', price: '₹99' },
      { name: 'High-Protein Egg White Platter', price: '₹109' },
    ],
  },
};

export const menuPosters = [
  { src: assetUrl('images/menu-page-1.webp'), label: 'Starters & Tandoor' },
  { src: assetUrl('images/menu-page-2.webp'), label: 'Breakfast & Fit Zone' },
  { src: assetUrl('images/menu-page-3.webp'), label: 'Noodles & Fried Rice' },
  { src: assetUrl('images/menu-page-4.webp'), label: 'Rice, Breads & Sides' },
  { src: assetUrl('images/menu-page-5.webp'), label: 'Main Course' },
  { src: assetUrl('images/fit-zone-poster.webp'), label: 'CORTEX Fit Zone' },
];
