// Shared product data used by the homepage preview grid and the full Products page.
import AmberWoodsImg from '../../assets/Products/jar candles.jpg'
import MidnightBloomImg from '../../assets/Candles/Jar Candle.png'
import CitrusGroveImg from '../../assets/Candles/Jar Candle.png'
import VanillaHearthImg from '../../assets/Candles/Clay Pot Candle.png'
import LavenderFieldsImg from '../../assets/Candles/Jar Candle.png'
import SmokedCedarImg from '../../assets/Candles/Clay Pot Candle.png'
import RoseClayImg from '../../assets/Candles/Clay Pot Candle.png'
import SeaSaltFigImg from '../../assets/Candles/Mold Candles.jpg'

const products = [
    {
        id: 'amber-woods',
        name: 'Amber Woods',
        note: 'Sandalwood · Amber · Musk',
        price: 28,
        image: AmberWoodsImg,
        tag: 'Bestseller',
        featured: true,
    },
    {
        id: 'midnight-bloom',
        name: 'Midnight Bloom',
        note: 'Jasmine · Black Fig · Vetiver',
        price: 32,
        image: MidnightBloomImg,
        tag: 'New',
        featured: true,
    },
    {
        id: 'citrus-grove',
        name: 'Citrus Grove',
        note: 'Bergamot · Orange Peel · Neroli',
        price: 26,
        image: CitrusGroveImg,
        tag: null,
        featured: true,
    },
    {
        id: 'vanilla-hearth',
        name: 'Vanilla Hearth',
        note: 'Vanilla Bean · Tonka · Oakmoss',
        price: 30,
        image: VanillaHearthImg,
        tag: null,
        featured: true,
    },
    {
        id: 'lavender-fields',
        name: 'Lavender Fields',
        note: 'Lavender · Chamomile · White Musk',
        price: 27,
        image: LavenderFieldsImg,
        tag: null,
        featured: false,
    },
    {
        id: 'smoked-cedar',
        name: 'Smoked Cedar',
        note: 'Cedarwood · Smoke · Leather',
        price: 33,
        image: SmokedCedarImg,
        tag: null,
        featured: false,
    },
    {
        id: 'rose-clay',
        name: 'Rose Clay',
        note: 'Rose · Pink Pepper · Clay',
        price: 29,
        image: RoseClayImg,
        tag: 'New',
        featured: false,
    },
    {
        id: 'sea-salt-fig',
        name: 'Sea Salt Fig',
        note: 'Sea Salt · Fig · Driftwood',
        price: 28,
        image: SeaSaltFigImg,
        tag: null,
        featured: false,
    },
]

export default products