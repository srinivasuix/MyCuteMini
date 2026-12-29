export type ProductCategoryId =
  | 'single-mini'
  | 'couple-mini'
  | 'family-mini'
  | 'bobbleheads'
  | 'pet-figurines';

export interface ProductCategory {
  id: ProductCategoryId;
  name: string;
  tagline: string;
  startingPriceInr: number;
  sizeOrCountSummary: string;
  options: string[];
  details: string;
  officialUrl: string;
  assetId: string;
  featured: boolean;
}

export const CUSTOM_SPEC_OPTION = 'Discuss a custom specification';

export const PRODUCTS: ProductCategory[] = [
  {
    id: 'couple-mini',
    name: 'Couple Mini',
    tagline: 'Your favourite two people, together in miniature.',
    startingPriceInr: 16500,
    sizeOrCountSummary: '7, 9.5, or 12 inches',
    options: ['7 inches', '9.5 inches', '12 inches', CUSTOM_SPEC_OPTION],
    details:
      'Hand-sculpted in synthetic ceramic from your reference photographs. Ideal for weddings, anniversaries, and shared milestones, with pose and attire tailored to your photos.',
    officialUrl: 'https://mycutemini.com/products/couple-mini',
    assetId: 'coupleMini',
    featured: true,
  },
  {
    id: 'single-mini',
    name: 'Single Mini',
    tagline: 'A little version of someone truly special.',
    startingPriceInr: 8500,
    sizeOrCountSummary: '7, 9.5, or 12 inches',
    options: ['7 inches', '9.5 inches', '12 inches', CUSTOM_SPEC_OPTION],
    details:
      'A personalised solo figurine sculpted by hand from clear portrait and outfit photographs. Suited to birthdays, graduations, retirements, and personal keepsakes.',
    officialUrl: 'https://mycutemini.com/products/single-mini',
    assetId: 'singleMini',
    featured: true,
  },
  {
    id: 'family-mini',
    name: 'Family Mini',
    tagline: 'Capture the people who feel like home.',
    startingPriceInr: 21500,
    sizeOrCountSummary: 'Family of 3, 4, or 5',
    options: ['Family of 3', 'Family of 4', 'Family of 5', CUSTOM_SPEC_OPTION],
    details:
      'Multiple family members sculpted together as one keepsake group. Share clear individual or group reference photos so the studio can confirm composition and final pricing.',
    officialUrl: 'https://mycutemini.com/products/family-mini',
    assetId: 'familyMini',
    featured: false,
  },
  {
    id: 'bobbleheads',
    name: 'Bobbleheads',
    tagline: 'A playful keepsake with a little extra personality.',
    startingPriceInr: 8500,
    sizeOrCountSummary: 'Single, couple, or family of 3',
    options: ['Single', 'Couple', 'Family of 3', CUSTOM_SPEC_OPTION],
    details:
      'Handmade personalised bobbleheads crafted from your photos, bringing a lighter, expressive touch to desk gifts, celebrations, and memorable occasions.',
    officialUrl: 'https://mycutemini.com/products/bobbleheads',
    assetId: 'bobbleheads',
    featured: false,
  },
  {
    id: 'pet-figurines',
    name: 'Pet Figurines',
    tagline: 'A tiny tribute to your four-legged best friend.',
    startingPriceInr: 14500,
    sizeOrCountSummary: '8-inch listing',
    options: ['8 inches', CUSTOM_SPEC_OPTION],
    details:
      'Hand-sculpted 8-inch pet miniature capturing posture, markings, and favourite collar or accessory details from clear photographs.',
    officialUrl: 'https://mycutemini.com/products/pet-figurines',
    assetId: 'petFigurines',
    featured: false,
  },
];

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
