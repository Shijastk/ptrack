// HS (Harmonized System) commodity codes for common consumer goods.
//
// The first 6 digits of an HS code are harmonized worldwide by the WCO, so the
// values below are valid in every country (the US HTS, EU TARIC, UK Global
// Tariff, etc. all extend them with extra digits). This is a curated set of the
// products people most often look up before importing — accurate to the 6-digit
// subheading, but always confirm the country-specific full code with the
// destination customs authority for the exact duty rate.

export interface HsCode {
  /** 6-digit HS subheading, formatted "0000.00". */
  code: string
  /** Plain-English product name people search for. */
  product: string
  /** Short tariff-style description of the subheading. */
  description: string
  /** Grouping shown as a badge. */
  category: string
  /** Extra search terms / synonyms. */
  keywords: string[]
}

export const HS_CATEGORIES = [
  'Apparel',
  'Footwear & bags',
  'Electronics',
  'Home & furniture',
  'Beauty & health',
  'Food & drink',
  'Toys & hobby',
  'Sports & outdoors',
] as const

export const HS_CODES: HsCode[] = [
  // ── Apparel ──
  { code: '6109.10', product: 'T-shirt (cotton)', description: 'T-shirts, singlets and vests, knitted, of cotton', category: 'Apparel', keywords: ['tshirt', 'tee', 'top'] },
  { code: '6203.42', product: 'Jeans / trousers (cotton)', description: "Men's or boys' trousers and shorts, of cotton", category: 'Apparel', keywords: ['denim', 'pants', 'chinos'] },
  { code: '6110.20', product: 'Sweater / pullover (cotton)', description: 'Jerseys, pullovers, cardigans, knitted, of cotton', category: 'Apparel', keywords: ['jumper', 'hoodie', 'knitwear'] },
  { code: '6204.62', product: "Women's trousers (cotton)", description: "Women's or girls' trousers and shorts, of cotton", category: 'Apparel', keywords: ['leggings', 'pants'] },
  { code: '6201.40', product: 'Jacket / anorak (man-made)', description: "Men's anoraks, windcheaters of man-made fibres", category: 'Apparel', keywords: ['coat', 'windbreaker', 'parka'] },
  { code: '6505.00', product: 'Hat / cap', description: 'Hats and other headgear, knitted or made up from fabric', category: 'Apparel', keywords: ['beanie', 'baseball cap', 'headwear'] },

  // ── Footwear & bags ──
  { code: '6404.11', product: 'Sneakers / sports shoes', description: 'Sports footwear with textile uppers and rubber/plastic soles', category: 'Footwear & bags', keywords: ['trainers', 'running shoes', 'athletic'] },
  { code: '6403.99', product: 'Leather shoes', description: 'Footwear with leather uppers, other', category: 'Footwear & bags', keywords: ['boots', 'dress shoes', 'loafers'] },
  { code: '4202.21', product: 'Handbag (leather)', description: 'Handbags with outer surface of leather', category: 'Footwear & bags', keywords: ['purse', 'bag'] },
  { code: '4202.92', product: 'Backpack (textile)', description: 'Travel bags, backpacks with outer surface of textile materials', category: 'Footwear & bags', keywords: ['rucksack', 'duffel', 'bag'] },
  { code: '4202.12', product: 'Suitcase / luggage', description: 'Trunks, suitcases with outer surface of plastic or textile', category: 'Footwear & bags', keywords: ['travel', 'carry-on', 'luggage'] },

  // ── Electronics ──
  { code: '8517.13', product: 'Smartphone', description: 'Smartphones (telephones for cellular networks)', category: 'Electronics', keywords: ['mobile phone', 'iphone', 'android', 'cell phone'] },
  { code: '8471.30', product: 'Laptop / tablet', description: 'Portable data-processing machines ≤10 kg (laptops, tablets)', category: 'Electronics', keywords: ['notebook', 'macbook', 'ipad', 'computer'] },
  { code: '8518.30', product: 'Headphones / earphones', description: 'Headphones and earphones, whether or not with microphone', category: 'Electronics', keywords: ['earbuds', 'airpods', 'headset'] },
  { code: '8517.62', product: 'Smartwatch', description: 'Machines for reception/transmission of data (smartwatches)', category: 'Electronics', keywords: ['wearable', 'apple watch', 'fitness band'] },
  { code: '8528.72', product: 'Television', description: 'Reception apparatus for television, colour', category: 'Electronics', keywords: ['tv', 'smart tv', 'monitor'] },
  { code: '8525.89', product: 'Digital camera', description: 'Television cameras, digital cameras and video recorders', category: 'Electronics', keywords: ['dslr', 'mirrorless', 'camcorder'] },
  { code: '8507.60', product: 'Power bank (lithium battery)', description: 'Lithium-ion accumulators (power banks, battery packs)', category: 'Electronics', keywords: ['battery', 'portable charger'] },
  { code: '8504.40', product: 'Charger / power adapter', description: 'Static converters (chargers, power adapters)', category: 'Electronics', keywords: ['adapter', 'usb charger', 'plug'] },
  { code: '9504.50', product: 'Video game console', description: 'Video game consoles and machines, other than coin-operated', category: 'Electronics', keywords: ['playstation', 'xbox', 'nintendo', 'gaming'] },
  { code: '8471.60', product: 'Keyboard / mouse', description: 'Input units for data-processing (keyboards, mice)', category: 'Electronics', keywords: ['peripheral', 'gaming mouse'] },

  // ── Home & furniture ──
  { code: '9403.60', product: 'Wooden furniture', description: 'Other wooden furniture', category: 'Home & furniture', keywords: ['table', 'cabinet', 'shelf', 'desk'] },
  { code: '9401.30', product: 'Office / swivel chair', description: 'Swivel seats with variable height adjustment', category: 'Home & furniture', keywords: ['gaming chair', 'desk chair'] },
  { code: '9405.11', product: 'LED lamp / light fitting', description: 'Lamps and light fittings designed for LED light sources', category: 'Home & furniture', keywords: ['light', 'lighting', 'lamp'] },
  { code: '6302.31', product: 'Bed linen (cotton)', description: 'Bed linen of cotton', category: 'Home & furniture', keywords: ['bedsheets', 'duvet cover', 'pillowcase'] },
  { code: '7323.93', product: 'Stainless steel cookware', description: 'Table/kitchen articles of stainless steel', category: 'Home & furniture', keywords: ['pots', 'pans', 'cookware'] },
  { code: '3924.10', product: 'Plastic kitchenware', description: 'Tableware and kitchenware of plastics', category: 'Home & furniture', keywords: ['containers', 'tupperware', 'utensils'] },

  // ── Beauty & health ──
  { code: '3304.99', product: 'Makeup / skincare', description: 'Beauty or make-up and skin-care preparations', category: 'Beauty & health', keywords: ['cosmetics', 'foundation', 'moisturiser', 'serum'] },
  { code: '3303.00', product: 'Perfume / fragrance', description: 'Perfumes and toilet waters', category: 'Beauty & health', keywords: ['cologne', 'eau de parfum', 'scent'] },
  { code: '3305.10', product: 'Shampoo', description: 'Shampoos', category: 'Beauty & health', keywords: ['hair care', 'conditioner'] },
  { code: '2106.90', product: 'Vitamins / supplements', description: 'Food preparations not elsewhere specified (supplements)', category: 'Beauty & health', keywords: ['protein powder', 'multivitamin', 'nutrition'] },

  // ── Food & drink ──
  { code: '0901.21', product: 'Roasted coffee', description: 'Coffee, roasted, not decaffeinated', category: 'Food & drink', keywords: ['beans', 'ground coffee'] },
  { code: '0902.30', product: 'Tea (black)', description: 'Black tea (fermented), in packings ≤3 kg', category: 'Food & drink', keywords: ['green tea', 'leaves'] },
  { code: '1806.90', product: 'Chocolate', description: 'Chocolate and other cocoa preparations, other', category: 'Food & drink', keywords: ['cocoa', 'candy', 'confectionery'] },
  { code: '2204.21', product: 'Wine', description: 'Wine of fresh grapes, in containers ≤2 litres', category: 'Food & drink', keywords: ['red wine', 'white wine', 'alcohol'] },
  { code: '2309.10', product: 'Pet food (dog/cat)', description: 'Dog or cat food, put up for retail sale', category: 'Food & drink', keywords: ['kibble', 'dog food', 'cat food'] },

  // ── Toys & hobby ──
  { code: '9503.00', product: 'Toys / building blocks', description: 'Tricycles, dolls, puzzles and other toys', category: 'Toys & hobby', keywords: ['lego', 'action figure', 'doll', 'puzzle', 'kids'] },
  { code: '9504.40', product: 'Playing cards', description: 'Playing cards', category: 'Toys & hobby', keywords: ['card game', 'trading cards'] },
  { code: '4901.99', product: 'Printed book', description: 'Printed books, brochures and similar, other', category: 'Toys & hobby', keywords: ['novel', 'textbook', 'manga'] },
  { code: '9202.90', product: 'Guitar / instrument', description: 'Other string musical instruments', category: 'Toys & hobby', keywords: ['acoustic', 'violin', 'music'] },
  { code: '3406.00', product: 'Candles', description: 'Candles, tapers and the like', category: 'Toys & hobby', keywords: ['scented candle', 'wax'] },

  // ── Sports & outdoors ──
  { code: '8712.00', product: 'Bicycle', description: 'Bicycles and other cycles, not motorised', category: 'Sports & outdoors', keywords: ['bike', 'cycle', 'mountain bike'] },
  { code: '8711.60', product: 'E-bike / e-scooter', description: 'Cycles with electric motor for propulsion', category: 'Sports & outdoors', keywords: ['electric bike', 'electric scooter'] },
  { code: '9506.62', product: 'Football / inflatable ball', description: 'Inflatable balls (footballs, basketballs)', category: 'Sports & outdoors', keywords: ['soccer ball', 'basketball', 'sports'] },
  { code: '9004.10', product: 'Sunglasses', description: 'Sunglasses', category: 'Sports & outdoors', keywords: ['shades', 'eyewear'] },
  { code: '6404.19', product: 'Sandals / casual shoes', description: 'Other footwear with textile uppers', category: 'Sports & outdoors', keywords: ['flip flops', 'slides'] },
  { code: '3926.20', product: 'Plastic accessories / phone case', description: 'Articles of apparel and accessories of plastics', category: 'Sports & outdoors', keywords: ['phone case', 'cover', 'plastic'] },
]

const norm = (s: string) => s.toLowerCase().trim()

/**
 * Search the curated HS set. Matches against product name, description, the
 * category, keywords and the numeric code itself. Returns results ranked so the
 * strongest matches (product-name / code starts-with) come first.
 */
export function searchHsCodes(query: string, category?: string): HsCode[] {
  const q = norm(query)
  const pool = category
    ? HS_CODES.filter((c) => c.category === category)
    : HS_CODES

  if (!q) return pool

  const digits = q.replace(/[^\d]/g, '')

  const scored = pool
    .map((c) => {
      const product = norm(c.product)
      const code = c.code.replace('.', '')
      let score = 0

      if (digits && code.startsWith(digits)) score = 100
      else if (digits && code.includes(digits)) score = 60
      else if (product.startsWith(q)) score = 90
      else if (product.includes(q)) score = 70
      else if (c.keywords.some((k) => norm(k).includes(q))) score = 50
      else if (norm(c.description).includes(q)) score = 30
      else if (norm(c.category).includes(q)) score = 20

      return { c, score }
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.c.product.localeCompare(b.c.product))

  return scored.map((x) => x.c)
}
