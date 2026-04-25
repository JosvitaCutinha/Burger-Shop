// Central image registry — swap these paths with your local files
// e.g. import { IMG_HERO } from '../assets/images'
// Place your images in /public/images/ and update the paths below

export const IMG_HERO        = '/images/burger-hero.jpg';       // double smash patty (image 1)
export const IMG_ABOUT_HERO  = '/images/burger-about.jpg';      // gourmet burger with fries (image 5)
export const IMG_ABOUT_RING  = '/images/burger-ring.jpg';       // veggie burger on plate (image 2)
export const IMG_SLIDER_1    = '/images/burger-slider1.jpg';    // triple stack with fries (image 3)
export const IMG_SLIDER_2    = '/images/burger-slider2.jpg';    // crispy chicken stack (image 4)
export const IMG_LOGIN_BG    = '/images/burger-login.jpg';      // dark bg burger with fries (image 5)

// Menu burger images (drop files into /public/images/menu/)
export const MENU_IMAGES = [
  '/images/menu/burger-1.jpg',  // Smoky Onion Crunch
  '/images/menu/burger-2.jpg',  // Mushroom Swiss Melt
  '/images/menu/burger-3.jpg',  // Classic Cheeseburger
  '/images/menu/burger-4.jpg',  // Smash Sauce Special
  '/images/menu/burger-5.jpg',  // Double Smash
  '/images/menu/burger-6.jpg',  // Crispy Chicken
  '/images/menu/burger-7.jpg',  // Paneer Royale
];
export const IMG_LOGO          = '/images/logo.png';              // "Big Burger" logo image
export const IMG_BURGER_ICON   = '/images/burger-icon.png';       // cartoon burger illustration (previous)
export const IMG_BURGER_QUOTES = '/images/burger-quotes.png';     // Flavorise cartoon burger for quotes section

// Fallback for quotes burger — inline data URI of a cartoon burger SVG
export const FALLBACK_BURGER_QUOTES = 'https://cdn-icons-png.flaticon.com/512/3075/3075977.png';

// Unsplash fallbacks (used until you drop your files into /public/images/)
export const FALLBACK_HERO        = 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1400&q=80';
export const FALLBACK_ABOUT_HERO  = 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1400&q=80';
export const FALLBACK_ABOUT_RING  = 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=800&q=80';
export const FALLBACK_SLIDER_1    = 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=900&q=80';
export const FALLBACK_SLIDER_2    = 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=900&q=80';
export const FALLBACK_LOGIN_BG    = 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200&q=80';
