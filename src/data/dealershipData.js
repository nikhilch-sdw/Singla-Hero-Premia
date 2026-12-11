export const DEALERSHIP_INFO = {
  name: 'Singla Hero Premia',
  legalName: 'Singla Agencies — Authorized Hero MotoCorp Premia Dealership',
  address: 'F-89/14, Pocket F, Okhla Industrial Area Phase 1, Near ESIC Hospital, New Delhi – 110020',
  shortAddress: 'Okhla Phase 1, New Delhi',
  phoneDisplay: '+91 92892 34180',
  phoneHref: 'tel:+919289234180',
  email: 'premia.singla.okhla@heromotocorp.biz',
  hours: 'Mon – Sun: 9:30 AM – 8:00 PM',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Singla+Agencies+Hero+Premia+F-89%2F14+Okhla+Industrial+Area+Phase+1+New+Delhi+110020&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Singla+Agencies+Hero+Premia+F-89%2F14+Okhla+Industrial+Area+Phase+1+New+Delhi+110020',
  instagramUrl: 'https://www.instagram.com/singla_hero_premia_okhla_/',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61573987312418',
};

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    eyebrow: 'Authorized Hero MotoCorp Premia Dealership',
    title: 'Precision Engineering. Elevated Showroom Experience.',
    description:
      'Discover the Hero Mavrick 440, Harley-Davidson X440, Karizma XMR, and Xpulse 210 at Singla Hero Premia, Okhla Phase 1.',
    ctaLabel: 'Explore Motorcycles',
    ctaAction: 'scroll-motorcycles',
    secondaryLabel: 'Book a Test Ride',
    secondaryAction: 'open-test-ride',
    image: '/images/hero/hero-banner-facade.jpg',
    objectPosition: 'center center',
    alt: 'Singla Hero Premia flagship showroom exterior in Okhla Phase 1, New Delhi',
  },
  {
    id: 'slide-2',
    eyebrow: '440cc Roadster Flagships',
    title: 'Command Every Mile With Pure Low-End Torque.',
    description:
      'Experience the muscular Hero Mavrick 440 and Harley-Davidson X440 with dedicated test rides and transparent finance options.',
    ctaLabel: 'Book a Test Ride',
    ctaAction: 'open-test-ride',
    secondaryLabel: 'View Lineup',
    secondaryAction: 'scroll-motorcycles',
    image: '/images/hero/hero-banner-roadster.jpg',
    objectPosition: 'center center',
    alt: '440cc roadster and streetfighter motorcycles displayed inside Hero Premia showroom',
  },
  {
    id: 'slide-3',
    eyebrow: 'Performance & Adventure',
    title: 'Liquid-Cooled Agility Backed by Premia Care.',
    description:
      'From the track-inspired Karizma XMR and Xtreme 250R to the trail-ready Xpulse 210—built for riders who demand more.',
    ctaLabel: 'Explore Motorcycles',
    ctaAction: 'scroll-motorcycles',
    secondaryLabel: 'Contact Dealership',
    secondaryAction: 'scroll-contact',
    image: '/images/hero/hero-banner-sport.jpg',
    objectPosition: 'center center',
    alt: 'Sports tourer and adventure dual-sport motorcycles displayed inside Hero Premia showroom',
  },
];

export const MOTORCYCLES = [
  {
    id: 'mavrick-440',
    vehicleType: 'Motorcycle',
    name: 'Hero Mavrick 440',
    category: 'Modern Roadster',
    displacement: '440 cc',
    price: '₹1,99,000',
    priceNote: 'Ex-Showroom, New Delhi',
    image: '/images/bikes/bike-mavrick-440.jpg?v=2',
    summary:
      'A muscular roadster engineered around a long-stroke 440cc TorqX engine with effortless highway poise and upright city ergonomics.',
    highlights: [
      '440cc air-oil cooled single-cylinder TorqX engine',
      '6-speed gearbox with assist & slipper clutch',
      'Dual-channel ABS with 320mm front disc',
      'All-LED projector lighting & connected eSIM cluster',
    ],
    colors: ['Phantom Black', 'Fearless Red', 'Celestial Blue', 'Arctic White'],
    specs: [
      { label: 'Engine', value: '440 cc, Air-Oil Cooled, SOHC' },
      { label: 'Max Power', value: '27.36 PS @ 6,000 rpm' },
      { label: 'Max Torque', value: '36 Nm @ 4,000 rpm' },
      { label: 'Transmission', value: '6-Speed Manual (Slipper Clutch)' },
      { label: 'Kerb Weight', value: '191 kg' },
      { label: 'Fuel Tank', value: '13.5 Litres' },
    ],
  },
  {
    id: 'harley-x440',
    vehicleType: 'Motorcycle',
    name: 'Harley-Davidson X440',
    category: 'Modern Classic',
    displacement: '440 cc',
    price: '₹2,39,500',
    priceNote: 'Ex-Showroom, New Delhi',
    image: '/images/bikes/bike-harley-x440.jpg?v=2',
    summary:
      'Co-developed with Harley-Davidson, pairing unmistakable retro roadster stance with punchy low-end torque and KYB USD forks.',
    highlights: [
      '440cc high-torque oil-cooled engine with signature exhaust note',
      '43mm KYB upside-down front forks & gas-charged twin shocks',
      '3.5-inch circular TFT display with turn-by-turn navigation',
      'Dual-channel ABS & machined alloy or spoke wheel options',
    ],
    colors: ['Matte Black', 'Denim Black', 'Vivid Dark Silver', 'Baja Orange'],
    specs: [
      { label: 'Engine', value: '440 cc, Single-Cylinder, Oil-Cooled' },
      { label: 'Max Power', value: '27.37 PS @ 6,000 rpm' },
      { label: 'Max Torque', value: '38 Nm @ 4,000 rpm' },
      { label: 'Transmission', value: '6-Speed Manual' },
      { label: 'Kerb Weight', value: '190.5 kg' },
      { label: 'Fuel Tank', value: '13.5 Litres' },
    ],
  },
  {
    id: 'karizma-xmr',
    vehicleType: 'Motorcycle',
    name: 'Hero Karizma XMR',
    category: 'Sports Tourer',
    displacement: '210 cc',
    price: '₹1,81,400',
    priceNote: 'Ex-Showroom, New Delhi',
    image: '/images/bikes/bike-karizma-xmr.jpg?v=2',
    summary:
      'An aerodynamic liquid-cooled sports tourer featuring a segment-first adjustable windscreen, DOHC 4-valve engine, and sharp fairing.',
    highlights: [
      '210cc liquid-cooled DOHC 4-valve high-revving engine',
      'Segment-first electrically/manually adjustable windscreen',
      'Class-D LED projector headlamp with auto illumination',
      'Dual-channel ABS & slip-and-assist clutch',
    ],
    colors: ['Matte Phantom Black', 'Iconic Yellow', 'Turbo Red'],
    specs: [
      { label: 'Engine', value: '210 cc, Liquid-Cooled, DOHC' },
      { label: 'Max Power', value: '25.5 PS @ 9,250 rpm' },
      { label: 'Max Torque', value: '20.4 Nm @ 7,250 rpm' },
      { label: 'Transmission', value: '6-Speed Manual (Slipper Clutch)' },
      { label: 'Kerb Weight', value: '163.5 kg' },
      { label: 'Fuel Tank', value: '11 Litres' },
    ],
  },
  {
    id: 'xpulse-210',
    vehicleType: 'Motorcycle',
    name: 'Hero Xpulse 210',
    category: 'Adventure Dual-Sport',
    displacement: '210 cc',
    price: '₹1,75,800',
    priceNote: 'Ex-Showroom, New Delhi',
    image: '/images/bikes/bike-xpulse-210.jpg?v=2',
    summary:
      'Built for highway touring and rugged trails alike, combining 210cc liquid-cooled performance with long-travel suspension.',
    highlights: [
      '210cc liquid-cooled DOHC engine with 6-speed gearbox',
      'Long-travel 210mm front / 205mm rear suspension',
      '21-inch front & 18-inch rear spoked wheels with switchable ABS',
      '4.2-inch TFT instrument console with rally ergonomics',
    ],
    colors: ['Alpine Silver', 'Glacier White', 'Wild Red'],
    specs: [
      { label: 'Engine', value: '210 cc, Liquid-Cooled, DOHC' },
      { label: 'Max Power', value: '24.6 PS @ 9,250 rpm' },
      { label: 'Max Torque', value: '20.7 Nm @ 7,250 rpm' },
      { label: 'Transmission', value: '6-Speed Manual' },
      { label: 'Ground Clearance', value: '220 mm' },
      { label: 'Wheel Setup', value: '21" Front / 18" Rear Spoke' },
    ],
  },
  {
    id: 'xtreme-250r',
    vehicleType: 'Motorcycle',
    name: 'Hero Xtreme 250R',
    category: 'Naked Streetfighter',
    displacement: '250 cc',
    price: '₹1,79,900',
    priceNote: 'Ex-Showroom, New Delhi',
    image: '/images/bikes/bike-xtreme-250r.jpg?v=2',
    summary:
      'A razor-sharp 250cc streetfighter delivering 30 PS class performance, trellis frame agility, and 43mm USD forks.',
    highlights: [
      '250cc liquid-cooled DOHC engine producing 30 PS',
      '0–60 km/h sprint in 3.25 seconds',
      '43mm USD front forks & 6-step preload-adjustable monoshock',
      'Switchable dual-channel ABS with lap & drag timer',
    ],
    colors: ['Stealth Black', 'Firestorm Red', 'Neon Shooting Star'],
    specs: [
      { label: 'Engine', value: '249.03 cc, Liquid-Cooled, DOHC' },
      { label: 'Max Power', value: '30 PS @ 9,250 rpm' },
      { label: 'Max Torque', value: '25 Nm @ 7,250 rpm' },
      { label: 'Transmission', value: '6-Speed Manual (Slipper Clutch)' },
      { label: 'Kerb Weight', value: '167.7 kg' },
      { label: 'Fuel Tank', value: '11.5 Litres' },
    ],
  },
  {
    id: 'xtreme-160r-4v',
    vehicleType: 'Motorcycle',
    name: 'Hero Xtreme 160R 4V',
    category: 'Performance Street',
    displacement: '163.2 cc',
    price: '₹1,38,500',
    priceNote: 'Ex-Showroom, New Delhi',
    image: '/images/bikes/bike-xtreme-160r.jpg?v=2',
    summary:
      'Lightweight, agile everyday street motorcycle featuring 4-valve oil-cooled tech, KYB USD forks, and dual-channel ABS.',
    highlights: [
      '163.2cc 4-valve oil-cooled engine with brisk mid-range',
      '37mm KYB upside-down front forks',
      'Drag timer & panic brake alert system',
      'Ergonomic single/split seat configuration',
    ],
    colors: ['Stealth Black', 'Kevlar Brown', 'Shooting Night Star'],
    specs: [
      { label: 'Engine', value: '163.2 cc, Oil-Cooled, 4-Valve' },
      { label: 'Max Power', value: '16.9 PS @ 8,500 rpm' },
      { label: 'Max Torque', value: '14.6 Nm @ 6,500 rpm' },
      { label: 'Transmission', value: '5-Speed Manual' },
      { label: 'Kerb Weight', value: '146 kg' },
      { label: 'Fuel Tank', value: '12 Litres' },
    ],
  },
  {
    id: 'vida-v2-pro',
    vehicleType: 'Scooter',
    name: 'VIDA V2 Pro',
    category: 'Electric Scooter',
    displacement: '3.94 kWh EV',
    price: '₹1,35,000',
    priceNote: 'Ex-Showroom, New Delhi',
    image: '/images/scooty/vida-v2.jpg?v=2',
    summary:
      'Hero MotoCorp’s flagship smart electric scooter featuring removable dual batteries, fast charging, and cruise control.',
    highlights: [
      'Removable 3.94 kWh dual lithium-ion battery pack',
      '165 km IDC certified range with 0–40 km/h in 2.9s',
      '7-inch TFT touchscreen with turn-by-turn navigation',
      '4 riding modes (Eco, Ride, Sport & Custom) + Reverse Assist',
    ],
    colors: ['Matte Abrax Orange', 'Matte White', 'Glossy Sports Red', 'Matte Cyan'],
    specs: [
      { label: 'Battery Capacity', value: '3.94 kWh (Removable Dual Pack)' },
      { label: 'Peak Power', value: '6 kW PMSM Motor' },
      { label: 'IDC Range', value: '165 km per charge' },
      { label: 'Top Speed', value: '90 km/h' },
      { label: 'Fast Charging', value: '0–80% in under 65 mins' },
      { label: 'Boot Space', value: '26 Litres Underseat' },
    ],
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    num: '01',
    icon: 'shield',
    title: 'Authorized Premia Flagship',
    description:
      'Factory-direct Hero Premia motorcycles with transparent on-road pricing and official manufacturer warranty.',
  },
  {
    num: '02',
    icon: 'compass',
    title: 'Dedicated Test Ride Fleet',
    description:
      'Back-to-back rides on the X440, Karizma XMR, Xpulse, and Xtreme lineup with product specialists.',
  },
  {
    num: '03',
    icon: 'creditCard',
    title: 'Tailored Finance & Exchange',
    description:
      'Rapid two-wheeler loan approvals with minimal paperwork and fair on-spot valuation for your old bike.',
  },
  {
    num: '04',
    icon: 'wrench',
    title: 'Certified Premia 3S Care',
    description:
      'Equipped service bays staffed by master technicians using diagnostic tooling and 100% genuine spares.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    src: '/images/showroom/client-facade.jpg',
    objectPosition: 'center 42%',
    caption: 'Singla Hero Premia Flagship Showroom — Okhla Phase 1',
  },
  {
    id: 'gal-2',
    src: '/images/showroom/client-harley-bay.jpg',
    objectPosition: 'center 72%',
    caption: 'Harley-Davidson X440 & Roadster Display Bay',
  },
  {
    id: 'gal-3',
    src: '/images/showroom/client-xpulse-bay.jpg',
    objectPosition: 'center 68%',
    caption: 'Hero Xpulse 210 & Xoom 160 Showcase Floor',
  },
  {
    id: 'gal-4',
    src: '/images/showroom/client-xtreme-lounge.jpg',
    objectPosition: 'center 58%',
    caption: 'Xtreme Motorcycle Display & Customer Lounge',
  },
  {
    id: 'gal-5',
    src: '/images/showroom/client-vida-zone.jpg',
    objectPosition: 'center 78%',
    caption: 'VIDA Electric Mobility Display Zone',
  },
  {
    id: 'gal-6',
    src: '/images/showroom/client-kiosk-lounge.jpg',
    objectPosition: 'center 58%',
    caption: 'Digital Configurator Kiosk & Consultation Lounge',
  },
  {
    id: 'gal-7',
    src: '/images/showroom/client-customer-desk.jpg',
    objectPosition: 'center 52%',
    caption: 'Customer Consultation & Showroom Lounge',
  },
  {
    id: 'gal-8',
    src: '/images/showroom/client-feature-wall.jpg',
    objectPosition: 'center 50%',
    caption: 'Architectural Feature Wall Inside Singla Hero Premia',
  },
  {
    id: 'gal-9',
    src: '/images/showroom/client-facade-alt.jpg',
    objectPosition: 'center 46%',
    caption: 'Hero PREMIA Showroom Entrance — Okhla Phase 1',
  },
];

export const TESTIMONIALS = [
  {
    id: 'rev-1',
    quote:
      'Picked up my Harley-Davidson X440 from Singla Hero Premia in Okhla. The showroom feels genuinely upscale, the test ride was arranged in ten minutes, and delivery paperwork was completely transparent.',
    author: 'Arjun Malhotra',
    meta: 'South Delhi • Harley-Davidson X440 Owner',
  },
  {
    id: 'rev-2',
    quote:
      'The product advisor helped me compare the Mavrick 440 and Karizma XMR back-to-back on a proper test ride. Fast loan sanction and zero hidden accessories charges at delivery.',
    author: 'Rohan Kapoor',
    meta: 'Noida • Hero Mavrick 440 Owner',
  },
  {
    id: 'rev-3',
    quote:
      'My Karizma XMR periodic service at Singla Premia workshop was seamless. Clean service bay, digital job card updates, and genuine parts used throughout.',
    author: 'Siddharth Verma',
    meta: 'Faridabad • Hero Karizma XMR Owner',
  },
  {
    id: 'rev-4',
    quote:
      'Traded in my old commuter bike for the Hero Xpulse 210. Received a very fair on-the-spot valuation and took delivery the same weekend with my family.',
    author: 'Vikramjit Singh',
    meta: 'New Delhi • Hero Xpulse 210 Owner',
  },
];

export const FAQS = [
  {
    question: 'Where is Singla Hero Premia located and what are the showroom timings?',
    answer:
      'Our flagship showroom is located at F-89/14, Pocket F, Okhla Industrial Area Phase 1 (Near ESIC Hospital), New Delhi – 110020. We are open all seven days from 9:30 AM to 8:00 PM.',
  },
  {
    question: 'How can I book a test ride for the Mavrick 440, X440, or Karizma XMR?',
    answer:
      'Click "Book a Test Ride" anywhere on this page or submit the enquiry form below with your preferred motorcycle. Please carry a valid driving licence when visiting the showroom for your ride.',
  },
  {
    question: 'What documents are required for two-wheeler finance and EMI?',
    answer:
      'For fast finance approval, carry your Aadhaar Card, PAN Card, recent passport-size photographs, and the last 3 months of bank statements or salary slips. Our in-house finance desk assists with instant eligibility checks.',
  },
  {
    question: 'Do you accept existing motorcycles or scooters for exchange?',
    answer:
      'Yes. Bring your current two-wheeler along with the original RC and valid insurance to our Okhla showroom for an immediate physical inspection and valuation adjusted directly against your new Hero Premia motorcycle.',
  },
  {
    question: 'Are genuine Hero Premia accessories and certified servicing available on site?',
    answer:
      'Yes, Singla Hero Premia operates an authorized 3S facility offering periodic maintenance, warranty support, genuine Hero spare parts, and official riding gear and accessories.',
  },
];
