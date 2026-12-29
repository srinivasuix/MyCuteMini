import type { ProductCategoryId } from './products';

export interface HeroExhibitItem {
  id: string;
  categoryId: ProductCategoryId;
  collectionName: string;
  title: string;
  description: string;
  startingPriceInr: number;
  sizes: string;
  characters: string;
  craftsmanship: string;
  material: string;
  imagePath: string;
  imageAlt: string;
  aspectRatio: number;
  width: number;
  height: number;
}

export const HERO_EXHIBITS: HeroExhibitItem[] = [
  {
    id: 'couple-mini',
    categoryId: 'couple-mini',
    collectionName: 'The Couple Collection',
    title: 'Couple Mini',
    description: 'Your favourite two people, together in miniature.',
    startingPriceInr: 16500,
    sizes: '7, 9.5, or 12 inches',
    characters: '2',
    craftsmanship: 'Handmade',
    material: 'Synthetic ceramic',
    imagePath: '/assets/cutouts/couple-mini.png',
    imageAlt:
      'Hand-sculpted couple miniature figurine in traditional wedding attire on a red base',
    aspectRatio: 519 / 960,
    width: 519,
    height: 960,
  },
  {
    id: 'single-mini',
    categoryId: 'single-mini',
    collectionName: 'The Individual Collection',
    title: 'Single Mini',
    description: 'A little version of someone truly special.',
    startingPriceInr: 8500,
    sizes: '7, 9.5, or 12 inches',
    characters: '1',
    craftsmanship: 'Handmade',
    material: 'Synthetic ceramic',
    imagePath: '/assets/cutouts/single-mini.png',
    imageAlt:
      'Hand-sculpted solo miniature figurine in a blue suit on a cream base',
    aspectRatio: 380 / 950,
    width: 380,
    height: 950,
  },
  {
    id: 'bobbleheads',
    categoryId: 'bobbleheads',
    collectionName: 'The Bobblehead Collection',
    title: 'Bobbleheads',
    description: 'A playful keepsake with a little extra personality.',
    startingPriceInr: 8500,
    sizes: 'Single, couple, or family of 3',
    characters: '1–3',
    craftsmanship: 'Handmade',
    material: 'Synthetic ceramic',
    imagePath: '/assets/cutouts/bobbleheads.png',
    imageAlt:
      'Custom handmade football bobblehead figurine on a green pitch base',
    aspectRatio: 500 / 952,
    width: 500,
    height: 952,
  },
  {
    id: 'family-mini',
    categoryId: 'family-mini',
    collectionName: 'The Family Collection',
    title: 'Family Mini',
    description: 'Capture the people who feel like home.',
    startingPriceInr: 21500,
    sizes: 'Family of 3, 4, or 5',
    characters: '3–5',
    craftsmanship: 'Handmade',
    material: 'Synthetic ceramic',
    imagePath: '/assets/cutouts/family-mini.png',
    imageAlt:
      'Family Mini group miniature sculpture of three family members on a terracotta base',
    aspectRatio: 770 / 954,
    width: 770,
    height: 954,
  },
  {
    id: 'pet-figurines',
    categoryId: 'pet-figurines',
    collectionName: 'The Pet Collection',
    title: 'Pet Figurines',
    description: 'A tiny tribute to your four-legged best friend.',
    startingPriceInr: 14500,
    sizes: '8 inches',
    characters: '1 pet',
    craftsmanship: 'Handmade',
    material: 'Synthetic ceramic',
    imagePath: '/assets/cutouts/pet-figurines.png',
    imageAlt:
      'Hand-sculpted Bernese Mountain Dog puppy miniature with a blue collar tag',
    aspectRatio: 601 / 960,
    width: 601,
    height: 960,
  },
];
