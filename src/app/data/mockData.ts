export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  rating: number;
  reviews: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  image: string;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  paymentStatus: 'pending' | 'completed';
  createdAt: Date;
  deliveryAddress: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "MacBook Pro 16-inch",
    description: "Apple M3 Max chip, 36GB RAM, 1TB SSD. Perfect for professionals and creators.",
    price: 2499.00,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop",
    category: "Electronics",
    stock: 15,
    rating: 4.9,
    reviews: 523
  },
  {
    id: "2",
    name: "Dell XPS 15 Laptop",
    description: "Intel Core i7, 16GB RAM, 512GB SSD, NVIDIA GTX graphics. Stunning 4K display.",
    price: 1699.00,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&h=500&fit=crop",
    category: "Electronics",
    stock: 22,
    rating: 4.7,
    reviews: 387
  },
  {
    id: "3",
    name: "Apple Watch Series 9",
    description: "Advanced health monitoring, fitness tracking, and seamless iPhone integration.",
    price: 429.00,
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500&h=500&fit=crop",
    category: "Watches",
    stock: 45,
    rating: 4.8,
    reviews: 892
  },
  {
    id: "4",
    name: "Rolex Submariner Style Watch",
    description: "Luxury automatic watch with stainless steel case and ceramic bezel. Water resistant.",
    price: 8500.00,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500&h=500&fit=crop",
    category: "Watches",
    stock: 5,
    rating: 5.0,
    reviews: 156
  },
  {
    id: "5",
    name: "Samsung Galaxy Watch 6",
    description: "Advanced health tracking, sleep monitoring, and personalized fitness coaching.",
    price: 299.00,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=500&fit=crop",
    category: "Watches",
    stock: 38,
    rating: 4.6,
    reviews: 445
  },
  {
    id: "6",
    name: "Floral Summer Maxi Dress",
    description: "Elegant flowing maxi dress with floral print. Perfect for summer events and parties.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop",
    category: "Dresses",
    stock: 67,
    rating: 4.5,
    reviews: 234
  },
  {
    id: "7",
    name: "Little Black Dress",
    description: "Classic elegant black dress suitable for cocktail parties and formal occasions.",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500&h=500&fit=crop",
    category: "Dresses",
    stock: 42,
    rating: 4.7,
    reviews: 567
  },
  {
    id: "8",
    name: "Bohemian Midi Dress",
    description: "Casual boho-style midi dress with beautiful patterns. Comfortable and stylish.",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&h=500&fit=crop",
    category: "Dresses",
    stock: 55,
    rating: 4.4,
    reviews: 189
  },
  {
    id: "9",
    name: "Formal Evening Gown",
    description: "Luxurious evening gown with sequin detailing. Perfect for weddings and galas.",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&h=500&fit=crop",
    category: "Dresses",
    stock: 18,
    rating: 4.9,
    reviews: 312
  },
  {
    id: "10",
    name: "Fenty Beauty Foundation",
    description: "Pro Filt'r Soft Matte Longwear Foundation. 50 shades for all skin tones.",
    price: 36.00,
    image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=500&h=500&fit=crop",
    category: "Makeup",
    stock: 120,
    rating: 4.8,
    reviews: 1245
  },
  {
    id: "11",
    name: "MAC Cosmetics Lipstick",
    description: "Iconic matte lipstick in Ruby Woo. Long-lasting formula with rich pigmentation.",
    price: 22.00,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&h=500&fit=crop",
    category: "Makeup",
    stock: 95,
    rating: 4.7,
    reviews: 876
  },
  {
    id: "12",
    name: "Urban Decay Eyeshadow Palette",
    description: "Naked3 Palette with 12 rose-hued neutral shades. Buttery smooth application.",
    price: 54.00,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&h=500&fit=crop",
    category: "Makeup",
    stock: 78,
    rating: 4.9,
    reviews: 1567
  },
  {
    id: "13",
    name: "Anastasia Beverly Hills Brow Kit",
    description: "Complete brow kit with powder duo, wax, and brushes for perfect brows.",
    price: 23.00,
    image: "https://images.unsplash.com/photo-1596704017254-9b121068ec31?w=500&h=500&fit=crop",
    category: "Makeup",
    stock: 64,
    rating: 4.6,
    reviews: 723
  },
  {
    id: "14",
    name: "Charlotte Tilbury Setting Spray",
    description: "Airbrush Flawless Setting Spray. Locks makeup for up to 16 hours.",
    price: 35.00,
    image: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=500&h=500&fit=crop",
    category: "Makeup",
    stock: 88,
    rating: 4.8,
    reviews: 934
  },
  {
    id: "15",
    name: "HP Pavilion Gaming Laptop",
    description: "AMD Ryzen 7, 16GB RAM, RTX 3060, 144Hz display. Perfect for gaming and work.",
    price: 1299.00,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop",
    category: "Electronics",
    stock: 28,
    rating: 4.5,
    reviews: 412
  },
  {
    id: "16",
    name: "Casio G-Shock Watch",
    description: "Rugged sports watch with shock resistance and 200m water resistance.",
    price: 129.00,
    image: "https://images.unsplash.com/photo-1587836374062-d60746f0af5c?w=500&h=500&fit=crop",
    category: "Watches",
    stock: 72,
    rating: 4.7,
    reviews: 634
  },
  {
    id: "17",
    name: "Wireless Noise-Cancelling Headphones",
    description: "Sony WH-1000XM5 with industry-leading noise cancellation and 30-hour battery.",
    price: 349.00,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    category: "Electronics",
    stock: 56,
    rating: 4.9,
    reviews: 2134
  },
  {
    id: "18",
    name: "Casual Wrap Dress",
    description: "Versatile wrap dress perfect for office or casual outings. Available in multiple colors.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=500&h=500&fit=crop",
    category: "Dresses",
    stock: 48,
    rating: 4.5,
    reviews: 298
  },
  {
    id: "19",
    name: "NARS Blush in Orgasm",
    description: "Iconic peachy-pink blush with golden shimmer. Universally flattering shade.",
    price: 30.00,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&h=500&fit=crop",
    category: "Makeup",
    stock: 102,
    rating: 4.8,
    reviews: 1876
  },
  {
    id: "20",
    name: "Microsoft Surface Laptop 5",
    description: "Intel Core i7, 16GB RAM, 512GB SSD. Sleek design with vibrant touchscreen.",
    price: 1599.00,
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500&h=500&fit=crop",
    category: "Electronics",
    stock: 19,
    rating: 4.6,
    reviews: 567
  },
  {
    id: "21",
    name: "Tissot Classic Automatic Watch",
    description: "Swiss-made automatic watch with leather strap and sapphire crystal.",
    price: 595.00,
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=500&h=500&fit=crop",
    category: "Watches",
    stock: 24,
    rating: 4.8,
    reviews: 287
  },
  {
    id: "22",
    name: "Lace Cocktail Dress",
    description: "Elegant lace overlay dress perfect for cocktail parties and special occasions.",
    price: 159.99,
    image: "https://images.unsplash.com/photo-1550639525-c97d455acf70?w=500&h=500&fit=crop",
    category: "Dresses",
    stock: 31,
    rating: 4.7,
    reviews: 423
  },
  {
    id: "23",
    name: "Maybelline Sky High Mascara",
    description: "Lengthening and volumizing mascara with bamboo extract and fiber formula.",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=500&h=500&fit=crop",
    category: "Makeup",
    stock: 145,
    rating: 4.5,
    reviews: 2345
  },
  {
    id: "24",
    name: "Lenovo ThinkPad X1 Carbon",
    description: "Business ultrabook with Intel Core i7, 16GB RAM, carbon fiber construction.",
    price: 1899.00,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=500&fit=crop",
    category: "Electronics",
    stock: 14,
    rating: 4.8,
    reviews: 456
  }
];

export const categories = ["All", "Electronics", "Watches", "Dresses", "Makeup"];

export const mockOrders: Order[] = [
  {
    id: "ORD-001",
    userId: "user-1",
    items: [
      {
        productId: "1",
        productName: "Wireless Headphones",
        quantity: 1,
        price: 199.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop"
      }
    ],
    totalAmount: 199.99,
    status: "delivered",
    paymentStatus: "completed",
    createdAt: new Date("2026-05-15"),
    deliveryAddress: "123 Main St, New York, NY 10001"
  },
  {
    id: "ORD-002",
    userId: "user-1",
    items: [
      {
        productId: "2",
        productName: "Smart Watch Pro",
        quantity: 1,
        price: 299.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop"
      },
      {
        productId: "4",
        productName: "Running Shoes",
        quantity: 2,
        price: 129.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop"
      }
    ],
    totalAmount: 559.97,
    status: "shipped",
    paymentStatus: "completed",
    createdAt: new Date("2026-05-20"),
    deliveryAddress: "123 Main St, New York, NY 10001"
  },
  {
    id: "ORD-003",
    userId: "user-1",
    items: [
      {
        productId: "6",
        productName: "Yoga Mat Premium",
        quantity: 1,
        price: 49.99,
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=100&h=100&fit=crop"
      }
    ],
    totalAmount: 49.99,
    status: "processing",
    paymentStatus: "completed",
    createdAt: new Date("2026-05-22"),
    deliveryAddress: "123 Main St, New York, NY 10001"
  }
];
