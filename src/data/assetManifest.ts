export type AssetStatus = 'placeholder' | 'approved';

export type AssetVisualCue =
  | 'hero'
  | 'single'
  | 'couple'
  | 'family'
  | 'bobblehead'
  | 'pet'
  | 'reference-photo'
  | 'sculpt-finish'
  | 'studio'
  | 'social';

export interface AssetEntry {
  id: string;
  placement: string;
  status: AssetStatus;
  localPath: string | null;
  referenceSourceUrl: string;
  aspectRatio: string;
  width: number;
  height: number;
  recommendedDimensions: string;
  alt: string;
  artDirectionNote: string;
  visualCue: AssetVisualCue;
}

/**
 * Editable Asset Manifest
 * -----------------------
 * Public URLs from mycutemini.com are recorded solely for owner identification.
 * No external media is hotlinked or scraped. To activate real photography:
 * 1. Place optimised local WebP/AVIF files inside `public/assets/`.
 * 2. Update `localPath` and set `status: 'approved'` after owner sign-off.
 */
export const ASSET_MANIFEST: Record<string, AssetEntry> = {
  brandLogo: {
    id: 'brandLogo',
    placement: 'Header & Footer wordmark',
    status: 'approved',
    localPath: '/assets/logo-hires.png',
    referenceSourceUrl:
      'https://mycutemini.com/cdn/shop/t/4/assets/logo.png?v=177247945597575600651567570282',
    aspectRatio: '2 / 1',
    width: 1408,
    height: 704,
    recommendedDimensions: '1408 × 704 px (2:1 ratio)',
    alt: 'MyCuteMini — Custom-made replica dolls, 100% handmade',
    artDirectionNote: 'Original MyCuteMini wordmark with preserved proportions.',
    visualCue: 'hero',
  },
  heroSculpture: {
    id: 'heroSculpture',
    placement: 'Hero background showcase',
    status: 'approved',
    localPath: '/assets/hero-bg.jpg',
    referenceSourceUrl:
      'Owner-supplied hero background visual',
    aspectRatio: '3 / 2',
    width: 1536,
    height: 1024,
    recommendedDimensions: '1536 × 1024 px (3:2 landscape)',
    alt: 'Handmade couple and solo miniature figurines displayed on warm cream studio pedestals',
    artDirectionNote:
      'Owner-supplied warm studio background with left negative space and right-aligned figurine pedestals.',
    visualCue: 'hero',
  },
  coupleMini: {
    id: 'coupleMini',
    placement: 'Collection — Couple Mini',
    status: 'approved',
    localPath: '/assets/couple-mini.jpg',
    referenceSourceUrl: 'Owner-supplied studio photograph',
    aspectRatio: '3 / 2',
    width: 1536,
    height: 1024,
    recommendedDimensions: '1536 × 1024 px (3:2 landscape)',
    alt: 'Couple Mini handmade replica figurine in beige waistcoat and green-purple saree on a red studio base',
    artDirectionNote:
      'Couple figurine showing celebratory attire and clear expressions.',
    visualCue: 'couple',
  },
  singleMini: {
    id: 'singleMini',
    placement: 'Collection — Single Mini',
    status: 'approved',
    localPath: '/assets/single-mini.jpg',
    referenceSourceUrl: 'Owner-supplied studio photograph',
    aspectRatio: '3 / 2',
    width: 1536,
    height: 1024,
    recommendedDimensions: '1536 × 1024 px (3:2 landscape)',
    alt: 'Single Mini handmade personalised figurine in a blue suit beside its reference portrait on a studio easel',
    artDirectionNote:
      'Individual portrait figurine showing outfit, posture, and hand-painted facial likeness.',
    visualCue: 'single',
  },
  familyMini: {
    id: 'familyMini',
    placement: 'Collection — Family Mini',
    status: 'approved',
    localPath: '/assets/family-mini.jpg',
    referenceSourceUrl:
      'Owner-supplied studio photograph',
    aspectRatio: '3 / 2',
    width: 1536,
    height: 1024,
    recommendedDimensions: '1536 × 1024 px (3:2 landscape)',
    alt: 'Family Mini group miniature sculpture of three family members on a terracotta base',
    artDirectionNote:
      'Multi-person family figurine group arranged on a single base with balanced framing.',
    visualCue: 'family',
  },
  bobbleheads: {
    id: 'bobbleheads',
    placement: 'Collection — Bobbleheads',
    status: 'approved',
    localPath: '/assets/bobbleheads.jpg',
    referenceSourceUrl:
      'Owner-supplied studio photograph',
    aspectRatio: '3 / 2',
    width: 1536,
    height: 1024,
    recommendedDimensions: '1536 × 1024 px (3:2 landscape)',
    alt: 'Custom handmade football bobblehead figurine on a pitch base',
    artDirectionNote:
      'Playful custom bobblehead showing expressive proportions and personalised accessories.',
    visualCue: 'bobblehead',
  },
  petFigurines: {
    id: 'petFigurines',
    placement: 'Collection — Pet Figurines',
    status: 'approved',
    localPath: '/assets/pet-figurines.jpg',
    referenceSourceUrl: 'Owner-supplied studio photograph',
    aspectRatio: '9 / 8',
    width: 1440,
    height: 1280,
    recommendedDimensions: '1440 × 1280 px',
    alt: 'Custom handmade Bernese Mountain Dog puppy miniature on a wooden base beside its reference photograph on an easel',
    artDirectionNote:
      'Hand-sculpted pet figurine capturing coat texture, collar details, and seated pose.',
    visualCue: 'pet',
  },
  transformPair: {
    id: 'transformPair',
    placement: 'Transformation — Reference photo & finished miniature',
    status: 'approved',
    localPath: '/assets/transformation-pair.jpg',
    referenceSourceUrl: 'Owner-supplied studio comparison photograph',
    aspectRatio: '3 / 2',
    width: 1536,
    height: 1024,
    recommendedDimensions: '1536 × 1024 px (3:2 landscape)',
    alt: 'Couple wedding reference photograph on a wooden easel beside the finished hand-sculpted miniature figurine on a studio workbench',
    artDirectionNote:
      'Owner-supplied side-by-side photograph showing the original reference portrait and finished miniature in studio light.',
    visualCue: 'sculpt-finish',
  },
  studioCraft: {
    id: 'studioCraft',
    placement: 'Studio Story — Artisan workbench',
    status: 'approved',
    localPath: '/assets/studio-workbench.jpg',
    referenceSourceUrl: 'Owner-supplied studio craftsmanship photograph',
    aspectRatio: '1 / 1',
    width: 1254,
    height: 1254,
    recommendedDimensions: '1254 × 1254 px (1:1 square)',
    alt: 'MyCuteMini artisan at a wooden workbench hand-painting fine gold details on a couple miniature beside the reference photograph',
    artDirectionNote:
      'Behind-the-scenes studio workbench photograph showing hand-painting and reference easel.',
    visualCue: 'studio',
  },
  studioMacro: {
    id: 'studioMacro',
    placement: 'Studio Story — Macro eye-painting detail',
    status: 'approved',
    localPath: '/assets/studio-macro.jpg',
    referenceSourceUrl: 'Owner-supplied macro craftsmanship photograph',
    aspectRatio: '1 / 1',
    width: 1254,
    height: 1254,
    recommendedDimensions: '1254 × 1254 px (1:1 square)',
    alt: 'Close-up of gloved artisan hands painting fine eye detail with a micro-brush on a handmade saree figurine',
    artDirectionNote:
      'Macro close-up showing fine brush detailing on facial features.',
    visualCue: 'studio',
  },
  socialPost1: {
    id: 'socialPost1',
    placement: 'Instagram Gallery — Post 1',
    status: 'approved',
    localPath: '/assets/social-1.jpg',
    referenceSourceUrl: 'https://www.instagram.com/mycutemini/reel/DafzklsSqN5/',
    aspectRatio: '4 / 5',
    width: 1024,
    height: 1536,
    recommendedDimensions: '1024 × 1536 px (4:5 gallery crop)',
    alt: 'Couple miniature figurine in beige saree and cream shirt against floral greenery',
    artDirectionNote: 'Cleared studio portrait from official Instagram.',
    visualCue: 'social',
  },
  socialPost2: {
    id: 'socialPost2',
    placement: 'Instagram Gallery — Post 2',
    status: 'approved',
    localPath: '/assets/social-2.jpg',
    referenceSourceUrl: 'https://www.instagram.com/mycutemini/reel/DZ18elGSPeo/',
    aspectRatio: '4 / 5',
    width: 1024,
    height: 1536,
    recommendedDimensions: '1024 × 1536 px (4:5 gallery crop)',
    alt: 'Wedding couple miniature in orange-green saree and blue kurta beside a Happy Married Life reference easel',
    artDirectionNote: 'Cleared studio portrait from official Instagram.',
    visualCue: 'social',
  },
  socialPost3: {
    id: 'socialPost3',
    placement: 'Instagram Gallery — Post 3',
    status: 'approved',
    localPath: '/assets/social-3.jpg',
    referenceSourceUrl: 'https://www.instagram.com/mycutemini/',
    aspectRatio: '4 / 5',
    width: 1024,
    height: 1536,
    recommendedDimensions: '1024 × 1536 px (4:5 gallery crop)',
    alt: 'Custom student miniature figurine holding a Best Student Award trophy',
    artDirectionNote: 'Cleared milestone keepsake portrait.',
    visualCue: 'social',
  },
  socialPost4: {
    id: 'socialPost4',
    placement: 'Instagram Gallery — Post 4',
    status: 'approved',
    localPath: '/assets/social-5.jpg',
    referenceSourceUrl: 'https://www.instagram.com/mycutemini/',
    aspectRatio: '4 / 5',
    width: 1024,
    height: 1536,
    recommendedDimensions: '1024 × 1536 px (4:5 gallery crop)',
    alt: 'Wedding couple miniature in a cobalt blue three-piece suit and red gold-embroidered bridal lehenga',
    artDirectionNote: 'Cleared bridal couple portrait.',
    visualCue: 'social',
  },
  socialPost5: {
    id: 'socialPost5',
    placement: 'Instagram Gallery — Post 5',
    status: 'approved',
    localPath: '/assets/gallery-2.jpg',
    referenceSourceUrl: 'https://www.instagram.com/mycutemini/',
    aspectRatio: '4 / 5',
    width: 1536,
    height: 1024,
    recommendedDimensions: '1024 × 1280 px (4:5 gallery crop)',
    alt: 'Traditional wedding couple miniature on a pink heart base beside their reference photograph on a wooden easel',
    artDirectionNote: 'Cleared couple portrait with reference easel.',
    visualCue: 'social',
  },
  socialPost6: {
    id: 'socialPost6',
    placement: 'Instagram Gallery — Post 6',
    status: 'approved',
    localPath: '/assets/studio-craft.jpg',
    referenceSourceUrl: 'https://www.instagram.com/mycutemini/',
    aspectRatio: '4 / 5',
    width: 1536,
    height: 1024,
    recommendedDimensions: '1024 × 1280 px (4:5 gallery crop)',
    alt: 'Handcrafted solo figurine in a patterned teal and purple saree on a red studio base',
    artDirectionNote: 'Cleared traditional saree keepsake portrait.',
    visualCue: 'social',
  },
  socialPost7: {
    id: 'socialPost7',
    placement: 'Instagram Gallery — Post 7',
    status: 'approved',
    localPath: '/assets/social-pet-pug.jpg',
    referenceSourceUrl: 'https://www.instagram.com/mycutemini/',
    aspectRatio: '4 / 5',
    width: 1440,
    height: 1280,
    recommendedDimensions: '1024 × 1280 px (4:5 gallery crop)',
    alt: 'Handcrafted pug miniature holding a yellow tennis ball on a wooden base beside its reference photograph',
    artDirectionNote: 'Cleared pet miniature keepsake portrait.',
    visualCue: 'social',
  },
};
