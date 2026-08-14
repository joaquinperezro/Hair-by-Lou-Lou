import { Product, CategoryItem, Article, Review } from '../types';
import velvetMaskImg from '../components/nourishing-mask.jpg';
import silkShampooImg from '../components/hydrating-shampoo.jpg';
import botanicalElixirImg from '../components/botanical-elixir.jpg';
import thermalMistImg from '../components/thermal-protect-mist.jpg';
import reconstructiveTreatmentImg from '../components/reconstructive-treatment.webp';
import restorativeConditionerImg from '../components/restorative-conditioner.webp';

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Velvet Nourishing Mask',
    subtitle: 'Intensive Moisture & Fiber Rebuilding',
    category: 'Treatments',
    price: 64,
    originalPrice: 72,
    rating: 4.9,
    reviewsCount: 128,
    imageUrl: velvetMaskImg,
    description: 'A deeply restorative conditioning treatment formulated with cold-pressed botanical oils and hydrolyzed silk protein to rebuild dry, porous strands.',
    benefits: [
      'Restores elasticity and deep moisture',
      'Protects against heat and environmental stress',
      'Leaves hair silky without weighing down fine strands'
    ],
    howToUse: 'After cleansing, squeeze out excess water and apply generously from mid-lengths to ends. Leave for 5–10 minutes before rinsing thoroughly with cool water.',
    hairType: 'Dry, damaged, or color-treated hair',
    size: '250ml / 8.5 fl. oz.',
    isBestseller: true,
    isLouLousPick: false,
    badge: 'Salon Staple'
  },
  {
    id: 'prod-2',
    name: 'Silk Glow Hydrating Shampoo',
    subtitle: 'Sulfate-Free Moisture Surge Cleanser',
    category: 'Shampoo',
    price: 48,
    rating: 4.8,
    reviewsCount: 94,
    imageUrl: silkShampooImg,
    description: 'A gentle, rich-lathering shampoo infused with chamomile extract and vitamin E that cleanses hair while preserving natural lipid moisture.',
    benefits: [
      'Gently purifies without stripping color',
      'Imparts weightless shine and softness',
      'Sulfate, paraben, and silicone-free formula'
    ],
    howToUse: 'Emulsify a small amount between wet palms. Massage into scalp using fingertips, working down through lengths. Rinse and repeat if desired.',
    hairType: 'All hair types, sensitive scalps',
    size: '300ml / 10.1 fl. oz.',
    isBestseller: true,
    isLouLousPick: false
  },
  {
    id: 'prod-3',
    name: 'Botanical Scalp & Hair Elixir',
    subtitle: 'Follicle Rejuvenating Oil Concentrate',
    category: 'Scalp Care',
    price: 78,
    rating: 5.0,
    reviewsCount: 86,
    imageUrl: botanicalElixirImg,
    description: 'A multi-correctional serum blending rosemary, jojoba, and bakuchiol to soothe scalp inflammation, stimulate root vigor, and smooth split ends.',
    benefits: [
      'Soothes dryness and calms irritated scalp',
      'Promotes healthier, fuller-looking hair growth',
      'Dual-use: scalp treatment oil or finishing glass-shine serum'
    ],
    howToUse: 'As a pre-wash ritual: Apply 5–8 drops onto scalp, massage gently and leave for 20 mins. As a finish: Smooth 1–2 drops through dry ends.',
    hairType: 'Dry scalp, thinning hair, or frizzy ends',
    size: '50ml / 1.7 fl. oz.',
    isBestseller: true,
    isLouLousPick: false,
    badge: 'Award Winner'
  },
  {
    id: 'prod-4',
    name: 'Thermal Protect & Polish Mist',
    subtitle: '230°C Heat Defense & Anti-Humidity Shield',
    category: 'Styling',
    price: 52,
    rating: 4.7,
    reviewsCount: 62,
    imageUrl: thermalMistImg,
    description: 'An ultra-fine weightless veil that shields hair fibers against thermal damage up to 230°C while taming humidity-induced frizz all day long.',
    benefits: [
      'Invisible, non-sticky heat protection',
      'Blocks out atmospheric humidity',
      'Adds light reflective glass shine'
    ],
    howToUse: 'Shake well. Mist evenly through damp hair prior to blow-drying, or light spray over dry hair before flat ironing or curling.',
    hairType: 'All hair types using hot styling tools',
    size: '200ml / 6.7 fl. oz.',
    isBestseller: true,
    isLouLousPick: false
  },
  {
    id: 'prod-5',
    name: 'Reconstructive Moisture Repair Treatment',
    subtitle: 'Lou Lou’s Signature Salon Formula',
    category: 'Treatments',
    price: 88,
    rating: 5.0,
    reviewsCount: 142,
    imageUrl: reconstructiveTreatmentImg,
    description: 'Lou Lou’s holy grail formula used at the shampoo bowl. Combines biomimetic keratin with cold-pressed abyssinian seed oil to bond fractured cuticle layers.',
    benefits: [
      'Seals broken hair bonds instantly',
      'Transforms coarse, brittle texture into velvet',
      'Extends salon color vibrancy between appointments'
    ],
    howToUse: 'Apply 1-2 pumps through towel-dried hair from roots to ends. Do not rinse out. Style as usual to activate heat-responsive nourishment.',
    hairType: 'Bleached, highlighted, heat-fatigued or brittle hair',
    size: '150ml / 5.1 fl. oz.',
    isBestseller: false,
    isLouLousPick: true,
    louLouNote: 'I recommend this for clients transitioning between seasons or recovering from intensive colour treatments. It penetrates deeply without weighing the hair down — a staple at my station.',
    badge: "Lou Lou's #1 Pick"
  },
  {
    id: 'prod-6',
    name: 'Silk Glow Restorative Conditioner',
    subtitle: 'Weightless Lipid Balance & Detangler',
    category: 'Conditioner',
    price: 50,
    rating: 4.9,
    reviewsCount: 79,
    imageUrl: restorativeConditionerImg,
    description: 'A luxurious daily conditioner that instantly detangles, seals hydration, and enhances natural movement without leaving heavy residue.',
    benefits: [
      'Instant slip and effortless detangling',
      'Smoothes rough cuticles for maximum light reflection',
      'Fortified with quinoa protein for strength'
    ],
    howToUse: 'After shampooing, glide through mid-lengths to ends. Leave on for 2–3 minutes before rinsing cleanly.',
    hairType: 'Fine to medium, color-treated or normal hair',
    size: '300ml / 10.1 fl. oz.',
    isBestseller: false,
    isLouLousPick: false
  },
  {
    id: 'prod-7',
    name: 'Luxe Volume Texture Powder',
    subtitle: 'Invisible Root Lift & Oil Absorber',
    category: 'Styling',
    price: 44,
    rating: 4.8,
    reviewsCount: 51,
    imageUrl: botanicalElixirImg,
    description: 'A micro-fine mineral powder that provides instant lived-in crown volume, grit, and scalp freshness without white residue.',
    benefits: [
      'Instant crown lift and airy texture',
      'Absorbs excess sebum cleanly',
      'Zero chalky cast or stiff feeling'
    ],
    howToUse: 'Puff lightly into dry roots. Work through with fingers to build custom lift and touchable texture.',
    hairType: 'Flat, fine, or second-day hair',
    size: '20g / 0.7 oz.',
    isBestseller: false,
    isLouLousPick: false
  },
  {
    id: 'prod-8',
    name: 'Clarifying Mint Scalp Scrub',
    subtitle: 'Exfoliating Sea Salt & Peppermint Detox',
    category: 'Scalp Care',
    price: 56,
    rating: 4.9,
    reviewsCount: 68,
    imageUrl: silkShampooImg,
    description: 'A refreshing pre-shampoo scrub with fine sea salt crystals and peppermint oil that gently dissolves product buildup and dead skin cells.',
    benefits: [
      'Deeply cleanses clogged scalp pores',
      'Invigorates scalp circulation',
      'Restores natural hair lightness and bounce'
    ],
    howToUse: 'Use once weekly. Part damp hair and massage scrub onto scalp in small circular motions. Rinse thoroughly before shampooing.',
    hairType: 'Oily roots, product buildup, flaky scalp',
    size: '200g / 7.0 oz.',
    isBestseller: false,
    isLouLousPick: false
  }
];

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'cat-shampoo',
    name: 'SHAMPOO',
    count: 6,
    tagline: 'Gentle, pH-balanced cleansers crafted for scalp health and fiber purity.',
    aspectRatio: '4/5'
  },
  {
    id: 'cat-conditioner',
    name: 'CONDITIONER',
    count: 5,
    tagline: 'Weightless lipid replenishers that detangle and seal essential moisture.',
    aspectRatio: '1/1'
  },
  {
    id: 'cat-treatments',
    name: 'TREATMENTS',
    count: 8,
    tagline: 'Concentrated masks and bond-building serums for intensive strand repair.',
    aspectRatio: '4/5'
  },
  {
    id: 'cat-styling',
    name: 'STYLING',
    count: 7,
    tagline: 'Heat protectants and texture finishes that sculpt without stiffness.',
    aspectRatio: '1/1'
  },
  {
    id: 'cat-scalp',
    name: 'SCALP CARE',
    count: 4,
    tagline: 'Holistic serums and exfoliants nurturing the foundation of healthy hair.',
    aspectRatio: '4/3'
  }
];

export const ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: 'The Golden Rules of Post-Colour Care',
    excerpt: 'How to protect tone vibrancy, seal porous cuticles, and prevent premature fading between salon visits.',
    category: 'COLOUR & REPAIR',
    readTime: '4 min read',
    date: 'August 2026'
  },
  {
    id: 'art-2',
    title: 'Why Scalp Health is the Secret to Hair Growth',
    excerpt: 'Understanding the scalp microbiome and why exfoliating your roots is as essential as skincare.',
    category: 'SCALP RITUALS',
    readTime: '5 min read',
    date: 'July 2026'
  },
  {
    id: 'art-3',
    title: 'How to Choose the Right Treatment for Your Porosity',
    excerpt: 'Low vs high porosity explained — and how protein vs moisture balance affects strand elasticity.',
    category: 'HAIR GUIDE',
    readTime: '6 min read',
    date: 'June 2026'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Clara M.',
    verified: true,
    hairType: 'Fine, Colour-Treated Blonde',
    rating: 5,
    title: 'Transformed my bleached hair',
    comment: 'After my balayage appointment, Lou Lou recommended the Velvet Mask. My hair feels impossibly soft and doesn’t get weighed down like other thick treatments.',
    productName: 'Velvet Nourishing Mask'
  },
  {
    id: 'rev-2',
    author: 'Sophie T.',
    verified: true,
    hairType: 'Thick, Coarse & Frizzy',
    rating: 5,
    title: 'Worth every single cent',
    comment: 'The Reconstructive Moisture Repair Treatment is magic in a bottle. I work in air conditioning all day and this keeps my hair smooth until night.',
    productName: 'Reconstructive Moisture Repair Treatment'
  },
  {
    id: 'rev-3',
    author: 'Gemma R.',
    verified: true,
    hairType: 'Sensitive Scalp & Fine Hair',
    rating: 5,
    title: 'Finally a shampoo that doesn’t irritate!',
    comment: 'Finding a sulfate-free shampoo that actually lathers nicely and leaves hair glossy was impossible until I tried the Silk Glow. Highly recommend.',
    productName: 'Silk Glow Hydrating Shampoo'
  }
];
