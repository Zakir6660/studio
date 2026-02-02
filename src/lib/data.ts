export const characterOptions = {
  faceShape: ['Oval', 'Square', 'Round', 'Heart', 'Long'],
  jawline: ['Defined', 'Soft', 'Square', 'Rounded'],
  cheeks: ['High', 'Low', 'Full', 'Chiseled'],
  chin: ['Prominent', 'Recessed', 'Cleft', 'Pointed'],
  nose: ['Straight', 'Roman', 'Upturned', 'Button'],
  lips: ['Full', 'Thin', 'Bow-shaped', 'Wide'],
  eyeColor: ['Brown', 'Blue', 'Green', 'Hazel', 'Amber', 'Grey', 'Red', 'Purple'],
  eyeType: ['Human', 'Glowing', 'Mechanical', 'Reptile'],
  specialEyes: ['None', 'Blind', 'Scarred', 'Heterochromia'],
  hairType: ['Straight', 'Wavy', 'Curly', 'Coily', 'Bald'],
  hairLength: ['Shaved', 'Short', 'Medium', 'Long', 'Very Long'],
  hairColor: ['Black', 'Brown', 'Blonde', 'Red', 'Grey', 'White', 'Blue', 'Pink'],
  beard: ['None', 'Stubble', 'Short Beard', 'Long Beard', 'Goatee'],
  skinMaterial: ['Human', 'Scales', 'Fur', 'Metal', 'Amphibian'],
  skinConditions: ['None', 'Freckles', 'Scars', 'Burns', 'Vitiligo', 'Wrinkles'],
  surfacePatterns: ['None', 'Stripes', 'Spots', 'Geometric'],
  ears: ['Human', 'Elf', 'Winged', 'None'],
  horns: ['None', 'Small', 'Large', 'Antlers'],
  teeth: ['Normal', 'Sharp', 'Missing', 'Gold'],
  tongue: ['Normal', 'Forked', 'Double'],
  top: ['T-Shirt', 'Shirt', 'Jacket'],
  bottom: ['Pants', 'Jeans'],
};

export const adScriptTemplates = [
  {
    value: 'tech-product-launch',
    label: 'Tech Product Launch',
    template: 'Introducing the new {product_name}. Experience the future of technology, designed to simplify your life. Get yours now!',
  },
  {
    value: 'fashion-brand-promo',
    label: 'Fashion Brand Promo',
    template: 'Unleash your style with {brand_name}. Our new collection is here to make a statement. Bold, elegant, and uniquely you. Shop today.',
  },
  {
    value: 'food-beverage-ad',
    label: 'Food &amp; Beverage Ad',
    template: 'Craving something delicious? Taste the incredible flavors of {product_name}. Pure ingredients, unforgettable taste. Grab one now!',
  },
];

export const voiceStyles = [
  { id: 'male-calm', name: 'Male (Calm)', voiceName: 'Algenib' },
  { id: 'male-energetic', name: 'Male (Energetic)', voiceName: 'Algenib' },
  { id: 'female-soft', name: 'Female (Soft)', voiceName: 'Achernar' },
  { id: 'female-confident', name: 'Female (Confident)', voiceName: 'Achernar' },
  { id: 'neutral', name: 'Neutral', voiceName: 'Geminus' },
];

export const languages: { name: string; tier: 'free' | 'pro' | 'premium' }[] = [
  { name: 'English', tier: 'free' },
  { name: 'Hindi', tier: 'free' },
  { name: 'Spanish', tier: 'pro' },
  { name: 'Portuguese', tier: 'pro' },
  { name: 'French', tier: 'pro' },
  { name: 'Arabic', tier: 'premium' },
];

export const tones = ['Friendly', 'Professional', 'Sales'];
