import { Schema, model, models } from "mongoose";

const productSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
    description: { type: String, required: true, trim: true, maxlength: 1000 },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, trim: true, maxlength: 50 },
    stock: { type: Number, required: true, min: 0, integer: true },
    imageUrl: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export const Product = models.Product || model("Product", productSchema);
