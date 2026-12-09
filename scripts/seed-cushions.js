require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/model-product');

async function seedCushions() {
  await mongoose.connect(process.env.MONGO_URL);
  const curvedId = '675000000000000000000002';
  const original = await Product.findOne({ _id: { $ne: curvedId } }).sort({ createdAt: 1 });
  await Product.updateOne({ _id: original?._id || '675000000000000000000001' }, {
    $set: { optionNumber: 1, image: '/new_product/sukoon-bag-orange.webp' },
    $setOnInsert: { name: 'الخيار ١', price: 297 }
  }, { upsert: true });
  await Product.updateOne({ _id: curvedId }, { $setOnInsert: {
    optionNumber: 2, name: 'الخيار ٢', image: '/new_product/newproduct2-orange.webp', price: 297
  } }, { upsert: true });
}

seedCushions().catch(error => {
  console.error(error.name, 'Could not initialize the cushion catalog');
  process.exitCode = 1;
}).finally(() => mongoose.disconnect());
