export interface MehndiService {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  duration: string;
  coverage: string;
  description: string;
  highlights: string[];
  imageSrc: string;
  imageAlt: string;
  secondaryImage?: {
    src: string;
    alt: string;
  };
}

export interface PortfolioWork {
  id: string;
  title: string;
  category: 'Bridal' | 'Arabic' | 'Festive' | 'Organic Craft';
  styleTag: string;
  stainNote: string;
  imageSrc: string;
  imageAlt: string;
  featured?: boolean;
  description: string;
}

export interface CraftStep {
  step: string;
  title: string;
  detail: string;
}

export const STUDIO_INFO = {
  name: 'Preet Mehndi Design',
  taglineScript: 'The Art of Elegance',
  taglineSub: 'Exquisite Henna Designs',
  addressLine1: 'Near Bakery Bites, Kahnuwan Road',
  addressLine2: 'Guru Ram Das Colony, Batala, Punjab 143505',
  fullAddress:
    'Near Bakery Bites, Kahnuwan Road, Guru Ram Das Colony, Batala, Punjab 143505',
  coordinates: '31.8234° N, 75.2088° E',
  mapsShareUrl: 'https://maps.app.goo.gl/NpGX89aSWGhq3uAGA',
  hours: 'Mon – Sun · 10:00 AM – 8:00 PM',
  serviceArea: 'Batala · Gurdaspur · Qadian · Amritsar',
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_bridal_henna_1796038630133.jpg',
  alt: 'Bridal hands adorned with intricate organic henna mehndi applied with an emerald and gold cone over lotus-embroidered emerald silk',
};

export const CRAFT_IMAGE = {
  src: '/src/assets/images/organic_henna_craft_1796038631744.jpg',
  alt: 'Hand-rolled emerald and gold foil organic henna cones alongside triple-sifted Sojat henna powder in a hammered brass bowl and essential oils',
};

export const PROOF_METRICS = [
  {
    value: '100%',
    label: 'Natural Sojat Henna',
    detail: 'Zero chemical dyes or synthetic black ink',
  },
  {
    value: '48 hr',
    label: 'Deep Mahogany Stain',
    detail: 'Triple-sifted botanical paste & essential oils',
  },
  {
    value: '7 Days',
    label: 'Weekly Studio Hours',
    detail: 'Open daily 10:00 AM – 8:00 PM in Batala',
  },
  {
    value: 'On-Site',
    label: 'Studio & Home Service',
    detail: 'Guru Ram Das Colony studio or wedding venues',
  },
];

export const MEHNDI_SERVICES: MehndiService[] = [
  {
    id: 'bridal-dulhan',
    number: '01',
    title: 'Royal Bridal & Dulhan Mehndi',
    subtitle: 'Full Forearm to Elbow · Custom Portraits & Motifs',
    duration: '4 – 6 Hours',
    coverage: 'Both Hands & Feet',
    description:
      'Bespoke Punjabi and Rajasthani bridal storytelling featuring dulha-dulhan portraits, sacred mandalas, intricate jaali latticework, and concealed groom initials tailored to your wedding ensemble.',
    highlights: [
      'Complimentary bridal stain consultation & cone test',
      'Custom motif sketches tailored to lehenga embroidery',
      'Fresh eucalyptus-clove organic paste mixed the same morning',
    ],
    imageSrc: '/src/assets/images/service_bridal_forearm_feet_1796038984634.jpg',
    imageAlt:
      'Full forearm bridal dulhan mehndi with intricate jaali latticework, bride-and-groom portrait, and matching bridal feet henna over emerald silk',
    secondaryImage: {
      src: '/src/assets/images/bridal_mehndi_showcase_1796038631139.jpg',
      alt: 'Symmetrical bridal palms with dulha-dulhan portraits and peacock borders',
    },
  },
  {
    id: 'engagement-sangeet',
    number: '02',
    title: 'Engagement, Roka & Sangeet',
    subtitle: 'Mid-Arm & Wrist Designs · Contemporary Fusion',
    duration: '1.5 – 2.5 Hours',
    coverage: 'Front & Back Palms',
    description:
      'Graceful Indo-Arabic vines, lotus borders, and fine geometric cuffs created to photograph effortlessly under evening ceremony lighting without overshadowing your ring or bangles.',
    highlights: [
      'Balanced negative-space floral patterns',
      'Fine-tip 0.3mm precision linework',
      'Quick-dry sealant application for smudge-free celebrations',
    ],
    imageSrc: '/src/assets/images/service_engagement_roka_1796038985445.jpg',
    imageAlt:
      'Contemporary Indo-Arabic lotus and wrist cuff mehndi on engagement hands wearing a diamond ring over deep emerald satin',
  },
  {
    id: 'karwa-chauth-festive',
    number: '03',
    title: 'Karwa Chauth, Teej & Festivals',
    subtitle: 'Traditional Paisley · Moon & Kalash Motifs',
    duration: '45 – 90 Mins',
    coverage: 'Full Palms & Wrists',
    description:
      'Celebratory Punjabi patterns honoring Karwa Chauth, Teej, and Diwali traditions with rich dark-staining organic henna, peacock flourishes, and delicate finger-cap detailing.',
    highlights: [
      'Priority festive appointment slots at Kahnuwan Road studio',
      'Traditional sieve, moon, and floral jaal variations',
      'Natural lemon-sugar aftercare balm guide',
    ],
    imageSrc: '/src/assets/images/service_festive_peacock_lotus_1796038986249.jpg',
    imageAlt:
      'Festive Karwa Chauth palms featuring symmetrical peacocks, crescent moon, and paisley motifs in deep mahogany henna stain',
  },
  {
    id: 'family-party-group',
    number: '04',
    title: 'Bridal Party & Family Ensembles',
    subtitle: 'Sisters, Mothers & Wedding Guests · Group Team',
    duration: '20 – 45 Mins / Guest',
    coverage: 'Custom Strip or Full Palm',
    description:
      'Coordinated multi-artist booking for sangeet nights and home celebrations across Batala and Gurdaspur so every family member receives unhurried, refined henna artistry.',
    highlights: [
      'Dedicated team of artists for seamless venue pacing',
      'Curated Arabic, Minimalist, and Mandala lookbooks',
      'Available at home or wedding palace venues',
    ],
    imageSrc: '/src/assets/images/service_bridesmaids_group_1796038986155.jpg',
    imageAlt:
      'Three sisters and bridesmaids hands arranged together displaying coordinated Arabic floral and mandala mehndi designs over emerald silk cuffs',
  },
];

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: 'royal-dulha-dulhan',
    title: 'Rajasthani Dulha-Dulhan Mandala',
    category: 'Bridal',
    styleTag: 'Full Bridal Palms · Peacock & Portrait',
    stainNote: '48-Hour Peak Mahogany Stain',
    imageSrc: '/src/assets/images/bridal_mehndi_showcase_1796038631139.jpg',
    imageAlt:
      'Symmetrical full-hand bridal mehndi featuring dulha-dulhan portraits, peacocks, and fine mandala borders over dark emerald velvet',
    featured: true,
    description:
      'Symmetrical bridal palms centering twin ceremonial portraits framed by scalloped lotus borders, peacocks, and shaded finger tips for rich contrast against gold kundan bangles.',
  },
  {
    id: 'indo-arabic-vine',
    title: 'Emerald Silk Indo-Arabic Vine',
    category: 'Arabic',
    styleTag: 'Back-of-Hand · Lotus & Trailing Leaves',
    stainNote: 'Fine-Tip Botanical Paste',
    imageSrc: '/src/assets/images/arabic_floral_henna_1796038632716.jpg',
    imageAlt:
      'Flowing Arabic floral vine and mandala henna design on the back of a hand resting on emerald satin silk',
    description:
      'Fluid floral trails anchored by a half-mandala cuff and delicate finger rings, ideal for engagement ceremonies, bridesmaids, and modern minimalist brides.',
  },
  {
    id: 'karwa-chauth-lantern',
    title: 'Karwa Chauth Lantern & Paisley',
    category: 'Festive',
    styleTag: 'Festive Palms · Fine Jaali & Paisley',
    stainNote: 'Clove-Eucalyptus Essential Blend',
    imageSrc: '/src/assets/images/karwachauth_festive_henna_1796038632960.jpg',
    imageAlt:
      'Festive Punjabi Karwa Chauth mehndi on both palms with intricate paisley and floral lacework beside brass lanterns',
    description:
      'Richly detailed festive palms weaving classic Punjabi paisley motifs with airy floral lacework and deep-stained fingertips.',
  },
  {
    id: 'bridal-application-ritual',
    title: 'Ceremonial Bridal Cone Artistry',
    category: 'Bridal',
    styleTag: 'Custom Bridal Session · Lotus Embroidery',
    stainNote: 'Same-Morning Fresh Batch',
    imageSrc: '/src/assets/images/hero_bridal_henna_1796038630133.jpg',
    imageAlt:
      'Artist applying fine bridal henna onto hands wearing kundan haathphool against emerald lotus silk',
    description:
      'Hand-drawn ceremonial work crafted to complement traditional Punjabi haathphool jewelry and embroidered bridal silhouettes.',
  },
  {
    id: 'sojat-organic-cones',
    title: 'Hand-Rolled Sojat Henna Cones',
    category: 'Organic Craft',
    styleTag: 'Botanical Preparation · Zero PPD',
    stainNote: 'Pure Eucalyptus & Lavender Oils',
    imageSrc: '/src/assets/images/organic_henna_craft_1796038631744.jpg',
    imageAlt:
      'Handcrafted emerald and gold mehndi cones beside fresh green Sojat henna powder in a brass bowl and essential oil bottle',
    description:
      'Every cone at Preet Mehndi Design is freshly mixed in small batches using triple-sifted Sojat henna leaves, organic lemon essence, and steam-distilled essential oils.',
  },
];

export const CRAFT_STEPS: CraftStep[] = [
  {
    step: '01',
    title: 'Triple-Sifted Sojat Leaf',
    detail:
      'We source first-harvest Rajasthan Sojat henna leaves, sifted three times through fine silk mesh for an effortless, lump-free 0.3mm flow.',
  },
  {
    step: '02',
    title: 'Pure Essential Oil Dye Release',
    detail:
      'Rested naturally for 18 hours with therapeutic eucalyptus and clove bud oils—producing a deep, warm mahogany stain without synthetic PPD or harsh chemicals.',
  },
  {
    step: '03',
    title: '48-Hour Stain Maturity Ritual',
    detail:
      'Every client leaves with our lemon-sugar sealant protocol and natural balm care instructions so your bridal color blooms darkest right on your wedding day.',
  },
];
