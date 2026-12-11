import "dotenv/config";
import mongoose from "mongoose";
import { Product } from "../models/Product";

async function seed() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is required");
  await mongoose.connect(process.env.MONGODB_URI);
  await Product.deleteMany({});
  await Product.insertMany([
    { name: "Classic Running Shoes", description: "Lightweight everyday running shoes.", price: 89.99, category: "Shoes", stock: 24, imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800" },
    { name: "Minimal Backpack", description: "A durable backpack for work and travel.", price: 49.5, category: "Accessories", stock: 18, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800" },
    { name: "Wireless Headphones", description: "Comfortable over-ear headphones with clear audio.", price: 129, category: "Electronics", stock: 12, imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800" },
    { name: "Smart Watch", description: "Fitness and notification tracking on your wrist.", price: 199.99, category: "Electronics", stock: 8, imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800" },
  ]);
  console.log("Seeded sample products");
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
