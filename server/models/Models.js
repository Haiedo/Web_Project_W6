const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const CategorySchema = new Schema({
  name: { type: String, required: true }
}, { versionKey: false });

const ProductSchema = new Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
  dateActive: { type: Number, default: Date.now() },
  hot: { type: Boolean, default: false },
  category: { type: Schema.Types.ObjectId, ref: 'Category' }
}, { versionKey: false });

const Category = mongoose.model('Category', CategorySchema);
const Product = mongoose.model('Product', ProductSchema);

module.exports = { Category, Product };