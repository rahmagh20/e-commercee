// Mock data for cosmetic products
export const mockProducts = [
  {
    id: "1",
    name: "Rose Hydrating Serum",
    description: "Intensive hydrating serum with rose water and hyaluronic acid. Provides 24h moisture and a natural glow.",
    price: 45.99,
    category: "Skincare",
    stock: 50,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400",
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400",
      "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400"
    ]
  },
  {
    id: "2",
    name: "Velvet Matte Lipstick - Ruby Red",
    description: "Long-lasting matte lipstick with intense color payoff. Enriched with vitamin E for comfortable wear.",
    price: 24.99,
    category: "Makeup",
    stock: 100,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400",
    images: [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400"
    ]
  },
  {
    id: "3",
    name: "Vitamin C Brightening Cream",
    description: "Daily moisturizer with 15% vitamin C complex. Reduces dark spots and evens skin tone.",
    price: 59.99,
    category: "Skincare",
    stock: 35,
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fccf2?w=400",
    images: [
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fccf2?w=400"
    ]
  },
  {
    id: "4",
    name: "Luxury Night Cream",
    description: "Rejuvenating night cream with retinol and peptides. Firms and reduces fine lines while you sleep.",
    price: 89.99,
    category: "Skincare",
    stock: 25,
    image: "https://images.unsplash.com/photo-1617897903246-719242758070?w=400",
    images: [
      "https://images.unsplash.com/photo-1617897903246-719242758070?w=400"
    ]
  },
  {
    id: "5",
    name: "Silk Foundation - Fair",
    description: "Lightweight, buildable coverage foundation with SPF 30. Natural finish that lasts all day.",
    price: 54.99,
    category: "Makeup",
    stock: 45,
    image: "https://images.unsplash.com/photo-1631214524020-7e18aac56aab?w=400",
    images: [
      "https://images.unsplash.com/photo-1631214524020-7e18aac56aab?w=400"
    ]
  },
  {
    id: "6",
    name: "Acquatic Primer",
    description: "Illuminating primer with pearl particles. Creates a smooth base and radiant glow.",
    price: 38.99,
    category: "Makeup",
    stock: 60,
    image: "https://images.unsplash.com/photo-1599305090598-17918a16d7c5?w=400",
    images: [
      "https://images.unsplash.com/photo-1599305090598-17918a16d7c5?w=400"
    ]
  },
  {
    id: "7",
    name: "Clay Purifying Mask",
    description: "Deep cleansing clay mask with tea tree and witch hazel. Removes impurities and minimizes pores.",
    price: 32.99,
    category: "Skincare",
    stock: 40,
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=400",
    images: [
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=400"
    ]
  },
  {
    id: "8",
    name: "Lash Boost Mascara",
    description: "Volume mascara that lifts and lengthens without clumping. Water-resistant formula.",
    price: 28.99,
    category: "Makeup",
    stock: 80,
    image: "https://images.unsplash.com/photo-1631214525544-2aa422f89c0e?w=400",
    images: [
      "https://images.unsplash.com/photo-1631214525544-2aa422f89c0e?w=400"
    ]
  },
  {
    id: "9",
    name: "Rose Quartz Face Roller",
    description: "Gua sha face roller made from genuine rose quartz. Promotes lymphatic drainage and reduces puffiness.",
    price: 34.99,
    category: "Skincare",
    stock: 30,
    image: "https://images.unsplash.com/photo-1617897903246-719242758070?w=400",
    images: [
      "https://images.unsplash.com/photo-1617897903246-719242758070?w=400"
    ]
  },
  {
    id: "10",
    name: "Coconut Hair Mask",
    description: "Deep conditioning hair mask with coconut oil and argan oil. Repairs damaged hair.",
    price: 29.99,
    category: "Haircare",
    stock: 55,
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=400",
    images: [
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=400"
    ]
  },
  {
    id: "11",
    name: "Aloe Vera Gel",
    description: "Pure aloe vera gel for face and body. Soothes sunburns and hydrates skin.",
    price: 18.99,
    category: "Skincare",
    stock: 120,
    image: "https://images.unsplash.com/photo-1611080541599-8c6dbde6ed28?w=400",
    images: [
      "https://images.unsplash.com/photo-1611080541599-8c6dbde6ed28?w=400"
    ]
  },
  {
    id: "12",
    name: "Perfume - Floral Dreams",
    description: "Elegant floral fragrance with jasmine, rose, and sandalwood. Long-lasting scent.",
    price: 79.99,
    category: "Fragrance",
    stock: 20,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400",
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400"
    ]
  }
];

export const categories = [
  "All",
  "Skincare",
  "Makeup",
  "Haircare",
  "Fragrance"
];

// Mock orders for dashboard
export const mockOrders = [
  {
    id: "ORD001",
    customerName: "Sarah Johnson",
    customerEmail: "sarah@email.com",
    products: [
      { name: "Rose Hydrating Serum", quantity: 2, price: 45.99 },
      { name: "Lash Boost Mascara", quantity: 1, price: 28.99 }
    ],
    total: 120.97,
    status: "pending",
    date: "2026-04-28"
  },
  {
    id: "ORD002",
    customerName: "Emma Wilson",
    customerEmail: "emma@email.com",
    products: [
      { name: "Vitamin C Brightening Cream", quantity: 1, price: 59.99 }
    ],
    total: 59.99,
    status: "shipped",
    date: "2026-04-27"
  },
  {
    id: "ORD003",
    customerName: "Lisa Brown",
    customerEmail: "lisa@email.com",
    products: [
      { name: "Luxury Night Cream", quantity: 1, price: 89.99 },
      { name: "Silk Foundation - Fair", quantity: 1, price: 54.99 }
    ],
    total: 144.98,
    status: "delivered",
    date: "2026-04-25"
  }
];
