export const STUDIO_INFO = {
  brandName: 'MyCuteMini',
  tagline: 'Handmade miniature figurines · Chennai, India · Since 2014',
  whatsappDisplay: '+91 9551904831',
  whatsappUrl: 'https://wa.me/919551904831',
  secondaryPhone: '+91 8610241025',
  tollFree: '1800 274 1500',
  email: 'info@mycutemini.in',
  address: '64A, First Floor, Arunachalam Main Road, Ambal Nagar, Porur, Chennai 600116, India',
  officialSite: 'https://mycutemini.com/',
  collectionUrl: 'https://mycutemini.com/collections/handmade-replica-dolls-collection',
  storyUrl: 'https://mycutemini.com/pages/our-story',
  contactUrl: 'https://mycutemini.com/pages/contact-us',
  shippingPolicyUrl: 'https://mycutemini.com/policies/shipping-policy',
  instagramUrl: 'https://www.instagram.com/mycutemini/',
} as const;

export const OCCASIONS = [
  'Birthday',
  'Wedding',
  'Anniversary',
  'Graduation',
  'Family memory',
  'Pet keepsake',
  'Retirement',
  'Other',
] as const;

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'Choose your mini',
    description: 'Pick a style for your special occasion.',
  },
  {
    stepNumber: 2,
    title: 'Share your photos',
    description: 'Send clear reference photographs.',
  },
  {
    stepNumber: 3,
    title: 'Make it personal',
    description: 'Confirm the details, pricing and timeline.',
  },
  {
    stepNumber: 4,
    title: 'Made by hand',
    description: 'Your miniature is crafted and prepared for delivery.',
  },
];

export interface PressArticle {
  publication: string;
  year: string;
  summary: string;
  url: string;
}

export const PRESS_ARTICLES: PressArticle[] = [
  {
    publication: 'The News Minute',
    year: '2016',
    summary: 'Chennai studio crafting personalised miniature dolls',
    url: 'https://www.thenewsminute.com/features/art-gifting-chennai-company-makes-miniature-dolls-make-occasions-memorable-52970',
  },
  {
    publication: 'Hindustan Times',
    year: '2019',
    summary: 'Handmade miniature replicas sculpted out of clay',
    url: 'https://www.hindustantimes.com/it-s-viral/chennai-artist-creates-cute-handmade-miniature-replicas-out-of-clay/story-kDF3iMcRJVBq7y7dzd6s1K.html',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  linkLabel?: string;
  linkUrl?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'cost',
    question: 'What does a miniature cost?',
    answer:
      'Prices start at ₹8,500 for Single Mini and Bobbleheads, and vary by style, size and custom details. The studio confirms your final quote before you order.',
  },
  {
    id: 'timeline',
    question: 'How long does it take?',
    answer:
      'Published delivery guidance is 6–10 weeks depending on the production queue. Please confirm your required date with the studio before ordering.',
  },
  {
    id: 'photos',
    question: 'What photos should I share?',
    answer:
      'Clear, well-lit photos where facial features are easy to see. Separate photos for outfits, poses or accessories are also helpful.',
  },
  {
    id: 'customise',
    question: 'Can I customise the pose or outfit?',
    answer:
      'Yes. You can share photo references for outfits, poses and accessories, subject to practical feasibility.',
  },
  {
    id: 'approval',
    question: 'Will I approve the sculpture first?',
    answer:
      'Head-sculpt approvals are available for applicable premium orders. Confirm what is included with your chosen commission before ordering.',
  },
  {
    id: 'international',
    question: 'Do you ship internationally?',
    answer:
      'Yes, international shipping is available. Final shipping charges, timelines and any destination duties are confirmed before ordering.',
  },
  {
    id: 'returns',
    question: 'Can I return or cancel an order?',
    answer:
      'Because every miniature is made to order, returns and cancellations are limited. Please review the official shipping policy before purchasing.',
    linkLabel: 'Read official shipping policy',
    linkUrl: 'https://mycutemini.com/policies/shipping-policy',
  },
  {
    id: 'different',
    question: 'Can you make something custom or in bulk?',
    answer:
      'Yes. For unusual specifications or bulk orders, reach out to the studio via WhatsApp or email.',
  },
];

export interface SocialGalleryItem {
  id: string;
  assetId: string;
  caption: string;
  postUrl: string;
  linkText: string;
}

export const SOCIAL_GALLERY: SocialGalleryItem[] = [
  {
    id: 'ig-1',
    assetId: 'socialPost1',
    caption: 'Couple keepsake',
    postUrl: 'https://www.instagram.com/mycutemini/reel/DafzklsSqN5/',
    linkText: 'View reel',
  },
  {
    id: 'ig-2',
    assetId: 'socialPost2',
    caption: 'Wedding keepsake',
    postUrl: 'https://www.instagram.com/mycutemini/reel/DZ18elGSPeo/',
    linkText: 'View reel',
  },
  {
    id: 'ig-3',
    assetId: 'socialPost3',
    caption: 'Achievement milestone mini',
    postUrl: 'https://www.instagram.com/mycutemini/',
    linkText: 'See on Instagram',
  },
  {
    id: 'ig-4',
    assetId: 'socialPost4',
    caption: 'Bridal couple keepsake',
    postUrl: 'https://www.instagram.com/mycutemini/',
    linkText: 'See on Instagram',
  },
  {
    id: 'ig-5',
    assetId: 'socialPost5',
    caption: 'Anniversary portrait keepsake',
    postUrl: 'https://www.instagram.com/mycutemini/',
    linkText: 'See on Instagram',
  },
  {
    id: 'ig-6',
    assetId: 'socialPost6',
    caption: 'Traditional saree keepsake',
    postUrl: 'https://www.instagram.com/mycutemini/',
    linkText: 'See on Instagram',
  },
  {
    id: 'ig-7',
    assetId: 'socialPost7',
    caption: 'Pet portrait keepsake',
    postUrl: 'https://www.instagram.com/mycutemini/',
    linkText: 'See on Instagram',
  },
];
