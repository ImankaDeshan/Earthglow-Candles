// Fragrance catalog used by both the homepage Fragrance Preview section and
// the full FragrancesPage. Add a new scent by pushing another object here —
// every component that reads this file picks it up automatically, no other
// changes needed.
//
// `icon`   selects which placeholder illustration renders (see
//          FragranceIcon.jsx for the available keys).
// `accent` tints that illustration's background chip.
// `family`, `mood`, `notes`, and `bestFor` are only used on the detailed
// FragrancesPage — the homepage preview cards only need name/description.

import CinnamonImg from '../../assets/Fragrance/Cinnamon.jpg'
import CoffeeImg from '../../assets/Fragrance/Coffee.jpg'
import GardeniaImg from '../../assets/Fragrance/Gardenia.jpg'
import JasmineImg from '../../assets/Fragrance/Jasmine.jpg'
import LavenderImg from '../../assets/Fragrance/Lavender.jpeg'
import RedRoseImg from '../../assets/Fragrance/RedRose.jpeg'
import SandalwoodImg from '../../assets/Fragrance/Sandalwood.jpeg'
import WhiteRoseImg from '../../assets/Fragrance/WhiteRose.jpg'

const fragrances = [
    {
        id: 'cinnamon',
        code:'EGFG-001',
        name: 'Cinnamon',
        description: 'Warm, spiced bark notes that fill a room with cozy comfort.',
        family: 'Spicy · Woody',
        image: CinnamonImg,
        icon: 'cinnamon',
        accent: '#b5651d',
        mood: 'Cozy & Warm',
        notes: { top: 'Cinnamon bark', heart: 'Clove, nutmeg', base: 'Cedarwood' },
        bestFor: ['Living rooms', 'Autumn evenings', 'Kitchens'],
    },
    {
        id: 'jasmine',
        name: 'Jasmine',
        code:'EGFG-002',
        description: 'Delicate white florals with a soft, sweet evening glow.',
        image: JasmineImg,
        icon: 'jasmine',
        accent: '#e8d97a',
        family: 'Floral · Sweet',
        mood: 'Soft & Romantic',
        notes: { top: 'Jasmine petal', heart: 'White tea', base: 'Soft musk' },
        bestFor: ['Bedrooms', 'Evening rituals', 'Gifting'],
    },
    {
        id: 'sandalwood',
        name: 'Sandalwood',
        code:'EGFG-003',
        description: 'Creamy, woody warmth with a smooth, grounding base.',
        image: SandalwoodImg,
        icon: 'sandalwood',
        accent: '#a97c50',
        family: 'Woody · Earthy',
        mood: 'Grounded & Calm',
        notes: { top: 'Sandalwood', heart: 'Amber', base: 'Vanilla' },
        bestFor: ['Meditation spaces', 'Studies', 'Cold nights'],
    },
    {
        id: 'white-rose',
        name: 'White Rose',
        code:'EGFG-004',
        description: 'Light, powdery petals with a clean, romantic finish.',
        image: WhiteRoseImg,
        icon: 'white-rose',
        accent: '#f3ece2',
        family: 'Floral · Powdery',
        mood: 'Fresh & Delicate',
        notes: { top: 'White rose', heart: 'Peony', base: 'White musk' },
        bestFor: ['Bathrooms', 'Spring mornings', 'Gifting'],
    },
    {
        id: 'red-rose',
        name: 'Red Rose',
        code:'EGFG-005',
        description: 'Rich, velvety bloom with a deep, classic rose heart.',
        image: RedRoseImg,
        icon: 'red-rose',
        accent: '#b3465c',
        family: 'Floral · Rich',
        mood: 'Romantic & Bold',
        notes: { top: 'Red rose', heart: 'Blackcurrant', base: 'Warm amber' },
        bestFor: ['Date nights', 'Living rooms', 'Anniversaries'],
    },
    {
        id: 'coffee',
        name: 'Coffee',
        code:'EGFG-006',
        description: 'Toasted, roasted beans with a bold, energizing edge.',
        image: CoffeeImg,
        icon: 'coffee',
        accent: '#4a3323',
        family: 'Gourmand · Bold',
        mood: 'Energizing & Rich',
        notes: { top: 'Roasted bean', heart: 'Cocoa', base: 'Dark caramel' },
        bestFor: ['Home offices', 'Mornings', 'Kitchens'],
    },
    {
        id: 'gardenia',
        name: 'Gardenia',
        code:'EGFG-007',
        description: 'Lush, creamy petals with a heady tropical sweetness.',
        image: GardeniaImg,
        icon: 'gardenia',
        accent: '#fdf6e3',
        family: 'Floral · Tropical',
        mood: 'Lush & Sweet',
        notes: { top: 'Gardenia bloom', heart: 'Coconut', base: 'Soft vanilla' },
        bestFor: ['Living rooms', 'Summer evenings', 'Gifting'],
    },
    {
        id: 'lavender',
        name: 'Lavender',
        code:'EGFG-008',
        description: 'Soft herbal florals that ease the room into calm.',
        image: LavenderImg,
        icon: 'lavender',
        accent: '#8b7fae',
        family: 'Herbal · Floral',
        mood: 'Calm & Soothing',
        notes: { top: 'Lavender bud', heart: 'Chamomile', base: 'White musk' },
        bestFor: ['Bedrooms', 'Bath time', 'Wind-down evenings'],
    },
]

export default fragrances