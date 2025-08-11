import f1_1 from './f1_1.jpeg'
import f1_2 from './f1_2.jpg'
import f1_3 from './f1_3.jpg'
import f2_1 from './f2_1.jpg'
import f2_2 from './f2_2.jpg'
import f2_3 from './f2_3.jpg'
import f3_1 from './f3_1.jpg'
import f3_2 from './f3_2.jpg'
import f3_3 from './f3_3.jpg'
import f4_1 from './f4_1.jpg'
import f4_2 from './f4_2.jpg'
import f4_3 from './f4_3.jpg'
import f5_1 from './f5_1.jpg'
import f5_2 from './f5_2.jpeg'
import f5_3 from './f5_3.jpg'
import f5_4 from './f5_4.jpg'
import f5_5 from './f5_5.jpg'
import f6_1 from './f6_1.jpg'
import f6_2 from './f6_2.jpg'
import f6_3 from './f6_3.jpg'
import f6_4 from './f6_4.jpg'
import f7_1 from './f7_1.jpg'
import f7_2 from './f7_2.jpg'
import f7_3 from './f7_3.jpg'
import f7_4 from './f7_4.jpg'
import f7_5 from './f7_5.jpg'
import f8_1 from './f8_1.jpg'
import f8_2 from './f8_2.jpeg'
import f8_3 from './f8_3.jpg'
import f8_4 from './f8_4.jpeg'
import p1_1 from './p1_1.jpeg'
import p1_2 from './p1_2.jpg'
import p1_3 from './p1_3.jpeg'
import p1_4 from './p1_4.jpg'
import p2_1 from './p2_1.jpeg'
import p2_2 from './p2_2.jpeg'
import p2_3 from './p2_3.jpeg'
import p2_4 from './p2_4.jpeg'
import p3_1 from './p3_1.png'
import p3_2 from './p3_2.jpg'
import p3_3 from './p3_3.jpg'
import p3_4 from './p3_4.jpeg'
import logo from './logo.png'
import searchicon from './searchicon.jpg'
import profileicon from './profileicon.jpg'
import carticon from './carticon.jpg'
import menuicon from './menuicon.png'
import menubackicon from './menubackicon.jpg'
import gazania1 from './gazania1.jpg'
import cherry from './cherry.jpg'
import cocopeat1 from './cocopeat1.png'
import cocopeat2 from './cocopeat2.webp'
import planting from './planting.jpg'
import succulent from './succulent.jpg'
import Seeds from './Seeds.avif'
import pots from './pots.jpg'
import fertilizers from './fertilizers.jpg'
import indoors from './indoors.webp'
import access from './access.avif'
import todaysspecial from './todaysspecial.png'
import instalogo from './instalogo.png'
import facelogo from './facelogo.png'
import linklogo from './linklogo.png'
import ytlogo from './ytlogo.png'

export const assets ={
  logo, searchicon, profileicon, carticon, menuicon, menubackicon, gazania1, cherry, cocopeat1, cocopeat2, planting, succulent, Seeds, pots, fertilizers, indoors, access, todaysspecial, instalogo, facelogo, linklogo, ytlogo
}

export const products = [
  {
    _id: "id1",
    name: "Single Petal Blue Aparajita Sapling",
    description: "Single Petal Blue Aparajita Sapling, striking blue flowers, single petal variety, fast-growing climber, perfect for fences and trellises, easy maintenance, used in herbal and religious practices, adds natural beauty to any garden.",
    price: 60,
    image: [f1_1, f1_2, f1_3],
    category: "Sapling",
    subcategory: "Flowering",
    date: 387389473889,
    bestseller: true
  },
  {
    _id: "id2",
    name: "Multi Petal Blue Aparajita Sapling",
    description: "Multi Petal Blue Aparajita Sapling, rich blue layered blooms, elegant multi-petal variety, fast-growing creeper, ideal for trellises and garden walls, low maintenance, great for ornamental and spiritual use, enhances garden aesthetics.",
    price: 90,
    image: [f2_1, f2_2, f2_3],
    category: "Sapling",
    subcategory: "Flowering",
    date: 387389473889,
    bestseller: true
  },
  {
    _id: "id3",
    name: "Multi Petal White Aparajita Sapling",
    description: "Multi Petal White Aparajita Sapling, pure white layered blooms, rare multi-petal variety, fast-growing climber, perfect for fences and arches, easy to grow, valued in herbal and devotional use, adds grace to any garden space.",
    price: 100,
    image: [f3_1, f3_2, f3_3],
    category: "Sapling",
    subcategory: "Flowering",
    date: 387389473889,
    bestseller: true
  },
  {
    _id: "id4",
    name: "Single Petal White Aparajita Sapling",
    description: "Single Petal White Aparajita Sapling, elegant white blooms, single petal variety, fast-growing climber, ideal for trellises and fences, low maintenance, used in traditional and spiritual practices, brings a serene touch to gardens.",
    price: 100,
    image: [f4_1, f4_2, f4_3],
    category: "Sapling",
    subcategory: "Flowering",
    date: 387389473889,
    bestseller: true
  },
  {
    _id: "id5",
    name: "Hybrid Black Rose Sapling",
    description: "Hybrid Black Rose Sapling, deep velvety blooms, rare and exotic variety, symbolizes mystery and elegance, perfect for garden highlights, strong fragrance, ideal for collectors and gifting, thrives with moderate care.",
    price: 100,
    image: [f5_1, f5_2, f5_3, f5_4, f5_5],
    category: "Sapling",
    subcategory: "Flowering",
    date: 387389473889,
    bestseller: true
  },
  {
    _id: "id6",
    name: "Miniature Pink Rose Sapling",
    description: "Miniature Pink Rose Sapling, soft pink blooms, compact and graceful, perfect for pots and small spaces, easy to maintain, blooms year-round with care, ideal for gifting, adds a delicate charm to any setting.",
    price: 100,
    image: [f6_1, f6_2, f6_3, f6_4],
    category: "Sapling",
    subcategory: "Flowering",
    date: 387389473889,
    bestseller: true
  },
  {
    _id: "id7",
    name: "Multi Color Portuluca Sapling",
    description: "Multi Color Portulaca Sapling, vibrant mix of blooms, drought-tolerant succulent, thrives in sunlight, fast-spreading ground cover, ideal for borders and pots, low maintenance, blooms daily in bright colors, perfect for summer gardens.",
    price: 100,
    image: [f7_1, f7_2, f7_3, f7_4, f7_5],
    category: "Sapling",
    subcategory: "Flowering",
    date: 387389473889,
    bestseller: true
  },
  {
    _id: "id8",
    name: "Miniature Red Rose Sapling",
    description: "Miniature Red Rose Sapling, vibrant red blooms, compact and elegant, perfect for pots or balconies, easy to care for, ideal for gifting, adds charm to any space.",
    price: 100,
    image: [f8_1, f8_2, f8_3, f8_4],
    category: "Sapling",
    subcategory: "Flowering",
    date: 387389473889,
    bestseller: true
  },
  {
    _id: "id9",
    name: "Aloe Vera Plant",
    description: "Aloe Vera Plant, thick fleshy leaves, rich in medicinal properties, air-purifying succulent, easy to grow indoors or outdoors, requires minimal watering, perfect for skincare and healing, adds a fresh green touch to any space.",
    price: 100,
    image: [p1_1, p1_2, p1_3, p1_4],
    category: "Sapling",
    subcategory: "Medicinal",
    date: 387389473889,
    bestseller: true
  },
  {
    _id: "id10",
    name: "Snake PLant Sapling",
    description: "Snake Plant Sapling, tall upright leaves, striking green and yellow patterns, excellent air purifier, thrives in low light, drought-tolerant, ideal for indoor spaces, low maintenance, perfect for homes and offices.",
    price: 100,
    image: [p2_1, p2_2, p2_3, p2_4],
    category: "Indoor",
    date: 387389473889,
    bestseller: true
  },
  {
    _id: "id11",
    name: "Spider Plant Sapling",
    description: "Spider Plant Sapling, arching green leaves with white stripes, natural air purifier, fast-growing and hardy, ideal for hanging pots and indoor décor, pet-friendly, thrives in indirect light, low maintenance, perfect for homes and offices.",
    price: 100,
    image: [p3_1, p3_2, p3_3, p3_4],
    category: "Indoor",
    date: 387389473889,
    bestseller: true
  }
];
