/**
 * All site content lives here — edit this file to update text, prices and photos.
 *
 * PHOTOS: the cafe's real photos live in /public/images/ (referenced as '/images/…').
 * Anything still using img('…') is an Unsplash placeholder — swap it for a real
 * photo when one is available. Originals are kept in /photos-original/.
 */

const img = (id, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

/* ------------------------------------------------------------------ */
/* Business details (from Google Maps listing)                         */
/* ------------------------------------------------------------------ */

export const cafe = {
  name: 'Khaasiyat Cafe',
  nameHindi: 'खासियत कैफे',
  rating: 4.9,
  reviewCount: 102,
  priceRange: '₹200–400 per person',
  services: ['Dine-in', 'Takeaway', 'Delivery'],
  address: {
    line1: 'Plot No. 15, Vijay Nagar,',
    line2: 'Scheme No. 113, Indore,',
    line3: 'Madhya Pradesh 452010',
    plusCode: 'QV6J+V8 Indore',
  },
  // TODO: confirm opening time + days with the owner (Google only shows closing time)
  hours: 'Open daily · till 11:30 PM',
  closingTime: '11:30 PM',
  phoneDisplay: '088277 65265',
  phoneTel: '+918827765265',
  whatsapp: '918827765265', // assumes this number is on WhatsApp — confirm
  instagram: 'https://www.instagram.com/', // TODO: replace with the cafe's Instagram handle URL
  mapsQuery: 'Khaasiyat Cafe, Plot no 15, Vijay Nagar, Scheme No 113, Indore, Madhya Pradesh 452010',
}

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(cafe.mapsQuery)}&output=embed`
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(cafe.mapsQuery)}`
export const reviewsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cafe.mapsQuery)}`

/* ------------------------------------------------------------------ */

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit Us', href: '#visit' },
]

export const heroImage = '/images/interior-dining.webp'

// Mobile/tablet hero slideshow (real cafe photos). position = crop focus.
export const heroSlides = [
  { src: '/images/interior-dining.webp', caption: 'Our dining hall', position: 'center 40%' },
  { src: '/images/edible-cup-coffee.webp', caption: 'Edible Cup Cold Coffee', position: 'center 72%' },
  { src: '/images/momo-pizza.webp', caption: 'Momo Fusion Pizza', position: 'center 55%' },
  { src: '/images/rooftop-mocktails.webp', caption: 'Evenings at Khaasiyat', position: 'center 70%' },
  { src: '/images/arch-corner.webp', caption: 'The Insta corner', position: 'center 35%' },
]

export const features = [
  {
    icon: 'chef',
    title: 'Fresh & Tasty',
    text: 'Everything made fresh to order, with generous portions.',
  },
  {
    icon: 'rupee',
    title: 'Budget Friendly',
    text: 'Great food at the best prices, ₹200–400 per person.',
  },
  {
    icon: 'smile',
    title: 'Polite & Friendly',
    text: 'Warm owners and staff who love to guide you through the menu.',
  },
  {
    icon: 'sofa',
    title: 'Cozy Ambience',
    text: 'A beautiful, relaxed space to chill with friends and family.',
  },
]

/* ------------------------------------------------------------------ */
/* Photos used by several sections (placeholders until real ones come) */
/* ------------------------------------------------------------------ */

const photos = {
  // Real cafe photos
  edibleCoffee: '/images/edible-cup-coffee.webp',
  momoPizza: '/images/momo-pizza.webp',
  // Placeholders (Unsplash) — replace when real photos arrive
  coldCoffee: img('1619158401201-8fa932695178', 700),
  sandwich: img('1528735602780-2552fd46c7af', 700),
  burger: img('1571091718767-18b5b1457add', 700),
  matcha: img('1582785513054-8d1bf9d69c1a', 700),
  noodles: img('1617622141675-d3005b9067c5', 700),
  manchurian: img('1525755662778-989d0524087e', 700),
  pasta: img('1621996346565-e3dbc646d9a9', 700),
  dosa: img('1668236543090-82eba5ee5976', 700),
}

// Highlights from the real menu (★ = specials on the menu card, plus review favourites).
export const favorites = [
  {
    name: 'Edible Cup Cold Coffee',
    description: 'Our signature cold coffee served in a cup you can actually eat.',
    price: 200,
    tag: 'Signature',
    image: photos.edibleCoffee,
    imagePosition: 'center 62%',
  },
  {
    name: 'Momo Fusion Pizza',
    description: 'Cheesy pizza with a crust crowned by juicy momos. The one everyone photographs!',
    price: null, // TODO: add price once the pizza menu page is shared
    tag: 'Fan Favourite',
    image: photos.momoPizza,
  },
  {
    name: 'Indori Special Sandwich',
    description: 'Our house special sandwich with a proper desi Indori twist.',
    price: 170,
    tag: "Chef's Special",
    image: photos.sandwich,
  },
  {
    name: 'Manchurian Dry',
    description: 'Crispy manchurian tossed in tangy Indo-Chinese sauce. Guests love it!',
    price: 120,
    tag: 'Guest Favourite',
    image: photos.manchurian,
  },
  {
    name: 'Khaasiyat Special Burger',
    description: 'The loaded house special burger. The one to try first.',
    price: 220,
    tag: "Chef's Special",
    image: photos.burger,
  },
]

/* ------------------------------------------------------------------ */
/* Full menu (from the cafe's printed menu card)                       */
/* special: true  → marked with * on the menu                          */
/* accent         → colour used on that menu page (maroon/navy/olive)  */
/* ------------------------------------------------------------------ */

export const menu = [
  {
    id: 'coffee',
    name: 'Coffee',
    hindi: 'कॉफ़ी',
    accent: 'maroon',
    tagline: 'Sip Buddy ★ thick, creamy & seriously khaas.',
    image: photos.edibleCoffee,
    imagePosition: 'center 62%',
    groups: [
      {
        title: 'Cold Coffee',
        items: [
          { name: 'Khaas Cold Coffee', price: 120 },
          { name: 'Caramel', price: 130 },
          { name: 'Hazelnut', price: 130 },
          { name: 'Irish', price: 140 },
          { name: 'Mocha Frappe', price: 150 },
          { name: 'Dark Chocolate', price: 160 },
          { name: 'Tiramisu', price: 160 },
          { name: 'Vietnamese', price: 170 },
          { name: 'Cold Coffee with Brownie', price: 180 },
        ],
      },
      {
        title: 'Edible Cups Special',
        note: 'Served in a cup you can eat!',
        items: [
          { name: 'Cold Coffee', price: 200 },
          { name: 'Oreo Crunch', price: 240 },
          { name: 'Hazelnut', price: 250 },
          { name: 'Dark Chocolate', price: 260 },
          { name: 'Kitkat', price: 260 },
        ],
      },
    ],
  },
  {
    id: 'matcha',
    name: 'Matcha & Ube',
    hindi: 'माचा',
    accent: 'olive',
    tagline: 'Earthy, dreamy & made for the gram.',
    image: photos.matcha,
    groups: [
      {
        title: 'Matcha',
        items: [
          { name: 'Cappuccino Matcha', price: 170 },
          { name: 'Matcha Iced Latte', price: 180 },
          { name: 'Tiramisu Matcha', price: 200 },
          { name: 'Strawberry Cloud Matcha', price: 250 },
          { name: 'Biscoff Matcha', price: 260 },
        ],
      },
      {
        title: 'Ube',
        items: [
          { name: 'Classic', price: 200 },
          { name: 'Blueberry', price: 240 },
          { name: 'Tiramisu', price: 240 },
          { name: 'Strawberry', price: 250 },
          { name: 'Matcha Magic', price: 280 },
        ],
      },
    ],
  },
  {
    id: 'sandwich',
    name: 'Sandwich',
    hindi: 'सैंडविच',
    accent: 'maroon',
    tagline: 'From Bombay kaccha to our Indori special.',
    image: photos.sandwich,
    groups: [
      {
        title: 'Sandwich',
        items: [
          { name: 'Masala', price: 90 },
          { name: 'Bombay Kaccha', price: 90 },
          { name: 'Masala Cheese', price: 100 },
          { name: 'Cheese Chutney', price: 110 },
          { name: 'Veg Club', price: 120 },
          { name: 'Cheese Corn', price: 120 },
          { name: 'Pizza Style', price: 160 },
          { name: 'Indori Special', price: 170, special: true },
          { name: 'Farmhouse Grill', price: 180 },
          { name: 'Peri-Peri Paneer', price: 190 },
          { name: 'Paneer Tikka', price: 200, special: true },
        ],
      },
      {
        title: 'Conewich & Fusion',
        items: [
          { name: 'Tandoori Paneer Conewich', price: 240 },
          { name: 'Veg Cheese Conewich', price: 220 },
          { name: 'Khaasiyat Fusion 4', price: 180 },
        ],
      },
    ],
  },
  {
    id: 'burger',
    name: 'Burger',
    hindi: 'बर्गर',
    accent: 'navy',
    tagline: 'Juicy, cheesy and stacked high.',
    image: photos.burger,
    groups: [
      {
        title: 'Burger',
        items: [
          { name: 'Classic Veg', price: 80 },
          { name: 'Veg Cheese', price: 100 },
          { name: 'Peri-Peri', price: 110 },
          { name: 'Tandoori Paneer', price: 150 },
          { name: 'Tandoori Crispy Cheese', price: 170 },
          { name: 'Korean Fire Paneer', price: 190, special: true },
          { name: 'Khaasiyat Special', price: 220, special: true },
        ],
      },
    ],
  },
  {
    id: 'chinese',
    name: 'Chinese',
    hindi: 'चाइनीज़',
    accent: 'navy',
    tagline: 'Desi-Chinese comfort, straight from the wok.',
    image: photos.noodles,
    groups: [
      {
        title: 'Chinese',
        items: [
          { name: 'Manchurian Gravy', price: 120 },
          { name: 'Manchurian Dry', price: 120 },
          { name: 'Chow Mein', price: 120 },
          { name: 'Hakka Noodles', price: 120 },
          { name: 'Chilli Garlic Noodles', price: 130 },
          { name: 'Schezwan Noodles', price: 130 },
          { name: 'Fried Rice', price: 120 },
          { name: 'Schezwan Rice', price: 130 },
          { name: 'Spring Roll', price: 150 },
          { name: 'Honey Chilli Potato', price: 180 },
          { name: 'Chilli Paneer', price: 200 },
        ],
      },
      {
        title: 'Sizzler',
        items: [
          { name: 'Chinese', price: 320 },
          { name: 'Italian', price: 350 },
        ],
      },
    ],
  },
  {
    id: 'pasta',
    name: 'Pasta & Garlic Bread',
    hindi: 'पास्ता',
    accent: 'olive',
    tagline: 'Saucy pastas & cheesy garlic bread.',
    image: photos.pasta,
    groups: [
      {
        title: 'Pasta',
        items: [
          { name: 'Red Sauce', price: 150 },
          { name: 'Tandoori', price: 180 },
          { name: 'White Sauce', price: 190 },
          { name: "Mac 'N Cheese", price: 200, special: true },
        ],
      },
      {
        title: 'Garlic Bread',
        items: [
          { name: 'Cheesy Garlic', price: 140 },
          { name: 'Veg Loaded Garlic', price: 160 },
          { name: 'Korean Cheesy Garlic', price: 200, special: true },
        ],
      },
    ],
  },
  {
    id: 'south-indian',
    name: 'South Indian',
    hindi: 'दक्षिण भारतीय',
    accent: 'navy',
    tagline: 'Crispy dosas, soft idlis & hot sambhar.',
    image: photos.dosa,
    groups: [
      {
        title: 'South Indian',
        items: [
          { name: 'Idli Sambhar', price: 40 },
          { name: 'Fried Idli', price: 50 },
          { name: 'Vada Sambhar', price: 60 },
          { name: 'Upma', price: 90 },
          { name: 'Onion Uttapam', price: 90 },
          { name: 'Tomato Uttapam', price: 90 },
          { name: 'Mix Uttapam', price: 110 },
        ],
      },
      {
        title: 'Dosa',
        items: [
          { name: 'Plain', price: 70 },
          { name: 'Masala', price: 80 },
          { name: 'Masala Cheese', price: 90 },
          { name: 'Schezwan', price: 100 },
          { name: 'Mysore Masala', price: 100 },
          { name: 'Jini', price: 150 },
          { name: 'Paneer Cheese', price: 160 },
          { name: 'Pizza', price: 160 },
          { name: 'Tomato Onion', price: 160 },
          { name: 'Paneer Tikka', price: 170 },
        ],
      },
    ],
  },
]

export const storyImage = '/images/sip-bite-repeat.webp'

// Real photos from the cafe. Grid fills 2 full rows on desktop:
// wide: true → spans 2 columns · position → CSS object-position for the crop
export const gallery = [
  { src: '/images/rooftop-mocktails.webp', alt: 'Mocktails and snacks under the night lights' },
  { src: '/images/momo-pizza.webp', alt: 'Momo fusion pizza on a wooden board' },
  { src: '/images/bulldog-butler.webp', alt: 'Our bulldog butler serving sandwiches', position: 'center 45%' },
  { src: '/images/edible-cup-coffee.webp', alt: 'Cold coffee in an edible chocolate cup', position: 'center 62%' },
  { src: '/images/interior-hall.webp', alt: 'Dining hall with marble tables and rattan lamps', wide: true },
  { src: '/images/arch-corner.webp', alt: 'Glowing arch with leaf wallpaper, our Insta corner', position: 'center 40%' },
  { src: '/images/bhaji-pav.webp', alt: 'Butter-grilled pav with bhaji and salad' },
]

// Real reviews from Google Maps (shortened where Google truncates them).
export const testimonials = [
  {
    quote:
      'Lovely experience visiting this place. The owner is super polite and very explanatory of what good things he has. We tried edible cold coffee, momos and fusion paneer peri peri pizza.',
    name: 'Anuj Gadre',
    meta: 'Local Guide · Google',
  },
  {
    quote:
      'Had a wonderful experience there and staff was so friendly and good!! A must recommend place ✨',
    name: 'Saumya Sharma',
    meta: 'Google review',
  },
  {
    quote:
      'Khasiyat Cafe ka experience kaafi achha raha. Food fresh aur tasty tha, especially Fried Rice aur Manchurian ka taste bahut nice laga 😋. Quantity bhi good thi.',
    name: 'Akshay Nagar',
    meta: 'Local Guide · Google',
  },
  {
    quote: 'Good ambience, tasty food at reasonable rates.',
    name: 'Google Reviewer',
    meta: 'Google review',
  },
  {
    quote: 'Taste and behaviour of staff is extremely good and beautiful atmosphere.',
    name: 'Google Reviewer',
    meta: 'Google review',
  },
  {
    quote: 'Perfect place and delicious food at best prices.',
    name: 'Google Reviewer',
    meta: 'Google review',
  },
]

export const reviewTags = ['Manchurian', 'Paneer', 'Polite owners', 'Budget friendly']

export const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About Us', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Reserve a Table', href: '#reserve' },
]
