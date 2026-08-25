import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...");

  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 10);
  await prisma.user.upsert({
    where: { email: "admin@footballzone.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@footballzone.com",
      password: hashedPassword,
      role: "admin",
    },
  });

  // Create test user
  const userPassword = await bcrypt.hash("user123", 10);
  await prisma.user.upsert({
    where: { email: "user@footballzone.com" },
    update: {},
    create: {
      name: "Test User",
      email: "user@footballzone.com",
      password: userPassword,
      role: "customer",
    },
  });

  // Seed products
  const productsList = [
    {
      name: "FC Barcelona Home Jersey 2025/26",
      slug: "barcelona-home-jersey-2526",
      description: "Official FC Barcelona home jersey for 2025/26. Lightweight Dri-FIT fabric for maximum performance on and off the pitch.",
      price: 89.99,
      originalPrice: 109.99,
      images: ["https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500"],
      category: "jersey",
      brand: "Nike",
      badge: "New",
      rating: 4.8,
      reviews: 124,
      inStock: true,
      sizes: ["S", "M", "L", "XL", "XXL"],
      featured: true,
    },
    {
      name: "Real Madrid Away Jersey 2025/26",
      slug: "real-madrid-away-jersey-2526",
      description: "Official Real Madrid away jersey. HEAT.RDY technology keeps you cool during the game.",
      price: 84.99,
      images: ["https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=500"],
      category: "jersey",
      brand: "Adidas",
      badge: "Hot",
      rating: 4.7,
      reviews: 98,
      inStock: true,
      sizes: ["S", "M", "L", "XL"],
      featured: true,
    },
    {
      name: "Manchester City Third Jersey 2025/26",
      slug: "man-city-third-jersey-2526",
      description: "Official Manchester City third jersey with dryCELL moisture-wicking technology.",
      price: 79.99,
      images: ["https://images.unsplash.com/photo-1508098682722-e99c643e7f0d?w=500"],
      category: "jersey",
      brand: "Puma",
      rating: 4.5,
      reviews: 67,
      inStock: true,
      sizes: ["S", "M", "L", "XL", "XXL"],
      featured: false,
    },
    {
      name: "PSG Home Jersey 2025/26",
      slug: "psg-home-jersey-2526",
      description: "Official Paris Saint-Germain home jersey. Premium quality with iconic design.",
      price: 94.99,
      originalPrice: 119.99,
      images: ["https://images.unsplash.com/photo-1529466819485-1b2f5a8b843e?w=500"],
      category: "jersey",
      brand: "Nike",
      badge: "Sale",
      rating: 4.6,
      reviews: 88,
      inStock: true,
      sizes: ["M", "L", "XL"],
      featured: true,
    },
    {
      name: "Nike Mercurial Superfly 10 Elite FG",
      slug: "nike-mercurial-superfly-10-elite",
      description: "Elite speed boots for firm ground. Lightweight Flyknit upper with ACC technology for all weather performance.",
      price: 249.99,
      images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"],
      category: "shoes",
      brand: "Nike",
      badge: "Best Seller",
      rating: 4.9,
      reviews: 213,
      inStock: true,
      sizes: ["39", "40", "41", "42", "43", "44", "45"],
      featured: true,
    },
    {
      name: "Adidas Predator Elite FG",
      slug: "adidas-predator-elite-fg",
      description: "Total control boots with Control Frame and Zone Skin technology for precision passing.",
      price: 219.99,
      images: ["https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500"],
      category: "shoes",
      brand: "Adidas",
      rating: 4.7,
      reviews: 145,
      inStock: true,
      sizes: ["40", "41", "42", "43", "44"],
      featured: true,
    },
    {
      name: "Puma Future 7 Ultimate FG/AG",
      slug: "puma-future-7-ultimate",
      description: "Adaptive fit boots for firm and artificial ground with FUZIONFIT+ compression band.",
      price: 199.99,
      originalPrice: 239.99,
      images: ["https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=500"],
      category: "shoes",
      brand: "Puma",
      badge: "Sale",
      rating: 4.6,
      reviews: 89,
      inStock: true,
      sizes: ["39", "40", "41", "42", "43"],
      featured: false,
    },
    {
      name: "Nike Phantom GX 2 Elite FG",
      slug: "nike-phantom-gx-2-elite",
      description: "Precision passing and control on firm ground with Ghost Lace system.",
      price: 229.99,
      images: ["https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500"],
      category: "shoes",
      brand: "Nike",
      rating: 4.8,
      reviews: 102,
      inStock: true,
      sizes: ["40", "41", "42", "43", "44", "45"],
      featured: false,
    },
    {
      name: "Adidas Champions League Ball 2026",
      slug: "adidas-ucl-ball-2026",
      description: "Official UEFA Champions League match ball with thermally bonded panels.",
      price: 49.99,
      images: ["https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500"],
      category: "accessories",
      brand: "Adidas",
      badge: "New",
      rating: 4.7,
      reviews: 178,
      inStock: true,
      sizes: ["Size 5"],
      featured: true,
    },
    {
      name: "Nike Goalkeeper Gloves GK Vapor",
      slug: "nike-gk-vapor-gloves",
      description: "Professional goalkeeper gloves with Contact Grip foam for superior handling.",
      price: 59.99,
      images: ["https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=500"],
      category: "accessories",
      brand: "Nike",
      rating: 4.5,
      reviews: 56,
      inStock: true,
      sizes: ["7", "8", "9", "10", "11"],
      featured: false,
    },
    {
      name: "Adidas Shin Guards Tiro Pro",
      slug: "adidas-shin-guards-tiro-pro",
      description: "Lightweight anatomical shin guards with ankle protection and non-slip backing.",
      price: 24.99,
      images: ["https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=500"],
      category: "accessories",
      brand: "Adidas",
      rating: 4.4,
      reviews: 44,
      inStock: true,
      sizes: ["S", "M", "L"],
      featured: false,
    },
    {
      name: "Nike Dri-FIT Training Socks",
      slug: "nike-dri-fit-socks",
      description: "Moisture-wicking football socks with cushioned sole for training and matches.",
      price: 14.99,
      images: ["https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500"],
      category: "accessories",
      brand: "Nike",
      rating: 4.3,
      reviews: 230,
      inStock: true,
      sizes: ["S", "M", "L", "XL"],
      featured: false,
    },
  ];

  for (const product of productsList) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }

  console.log("✅ Database seeded successfully!");
  console.log("👤 Admin: admin@footballzone.com / admin123");
  console.log("👤 User:  user@footballzone.com / user123");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
