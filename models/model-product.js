const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  optionNumber: { type: Number },
  size: String,
  name: { type: String, required: true },
  subtitle: { type: String },
  price: { type: Number, required: true },
  image: { type: String },
  subImages: [{ type: String }],
  stock: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
