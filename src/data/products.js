// Curated, licensed-free (Unsplash) imagery. Swap `img()` sources any time —
// just replace the URL string, no other code changes needed.
export const img = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const IMAGES = {
  heroKitchen: img('photo-1507089947368-19c1da9775ae', 2400),
  kitchenBlack: img('photo-1772016608838-d8d467da27e8', 2000),
  kitchenIsland: img('photo-1502005097973-6a7082348e28', 2000),
  kitchenMarble: img('photo-1722605090433-41d1183a792d', 2000),
  kitchenBar: img('photo-1632583824020-937ae9564495', 2000),
  kitchenPendant: img('photo-1601760561441-16420502c7e0', 2000),
  kitchenCabinet: img('photo-1600489000022-c2086d79f9d4', 2000),
  kitchenCounter: img('photo-1588854337236-6889d631faa8', 2000),
  kitchenWood: img('photo-1622372738946-62e02505feb3', 2000),
  kitchenSink: img('photo-1602028915047-37269d1a73f7', 1600),
  kitchenMug: img('photo-1586208958839-06c17cacdf08', 1600),
  diningTable: img('photo-1565183928294-7063f23ce0f8', 2000),
  sofaWhite: img('photo-1680775076360-568410f6aaa4', 2000),
  sofaRug: img('photo-1637846048269-9c04d7b1ab6a', 2000),
  livingWood: img('photo-1687180498602-5a1046defaa4', 2000),
  chesterfield: img('photo-1762320893556-71850b0e0f57', 2000),
  armchair: img('photo-1601392740426-907c7b028119', 1600),
  greenSofa: img('photo-1606744888344-493238951221', 1600),
}

export const COLLECTIONS = [
  {
    id: 'modular-kitchens',
    title: 'Modular Kitchens',
    tag: 'Signature',
    price: 'From ₹3,85,000',
    img: IMAGES.heroKitchen,
    desc: 'Fully customisable modular kitchen systems in lacquered, veneer or matte-PU finishes, engineered around your workflow.',
  },
  {
    id: 'kitchen-islands',
    title: 'Kitchen Islands',
    tag: 'Bestseller',
    price: 'From ₹1,45,000',
    img: IMAGES.kitchenIsland,
    desc: 'Statement islands in book-matched marble and solid oak, built as the social heart of the home.',
  },
  {
    id: 'wardrobes',
    title: 'Walk-in Wardrobes',
    tag: 'Bespoke',
    price: 'From ₹2,20,000',
    img: IMAGES.kitchenPendant,
    desc: 'Floor-to-ceiling storage systems with soft-close hardware, internal lighting and mirrored finishes.',
  },
  {
    id: 'living-room',
    title: 'Living Room Suites',
    tag: 'Curated',
    price: 'From ₹1,95,000',
    img: IMAGES.sofaWhite,
    desc: 'Hand-upholstered sofas and modular seating in Italian leather and heavyweight boucle.',
  },
  {
    id: 'dining',
    title: 'Dining Collections',
    tag: 'Heritage',
    price: 'From ₹98,000',
    img: IMAGES.diningTable,
    desc: 'Solid-wood dining tables paired with sculptural chairs, finished entirely by hand.',
  },
  {
    id: 'cabinetry',
    title: 'Custom Cabinetry',
    tag: 'Precision',
    price: 'From ₹1,10,000',
    img: IMAGES.kitchenMarble,
    desc: 'Built-in storage and media units tailored millimetre-by-millimetre to your architecture.',
  },
]

export const GALLERY = [
  IMAGES.kitchenBlack,
  IMAGES.sofaRug,
  IMAGES.kitchenBar,
  IMAGES.chesterfield,
  IMAGES.kitchenCounter,
  IMAGES.livingWood,
  IMAGES.kitchenWood,
  IMAGES.armchair,
  IMAGES.kitchenCabinet,
]

export const PACKAGES = [
  {
    id: 'essential',
    name: 'Essential',
    price: 185000,
    display: '₹1,85,000',
    tagline: 'Design consultation + deposit',
    features: [
      '1:1 design consultation',
      '3D visualisation of your space',
      'Material & finish palette',
      'Priority production slot',
    ],
  },
  {
    id: 'signature',
    name: 'Signature',
    price: 385000,
    display: '₹3,85,000',
    tagline: 'Full modular kitchen deposit',
    popular: true,
    features: [
      'Everything in Essential',
      'Dedicated project architect',
      'Premium hardware & fittings',
      'On-site installation team',
      '10-year craftsmanship warranty',
    ],
  },
  {
    id: 'atelier',
    name: 'Atelier',
    price: 750000,
    display: '₹7,50,000',
    tagline: 'Whole-home furniture deposit',
    features: [
      'Everything in Signature',
      'Kitchen + wardrobes + living suite',
      'Bespoke material sourcing',
      'White-glove concierge service',
    ],
  },
]
