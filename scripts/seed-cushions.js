require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/model-product');

async function seedCushions() {
  await mongoose.connect(process.env.MONGO_URL);
  const curvedId = '675000000000000000000002';
  const original = await Product.findOne({ _id: { $ne: curvedId } }).sort({ createdAt: 1 });
  await Product.updateOne({ _id: original?._id || '675000000000000000000001' }, {
    $set: { optionNumber: 1, size: '32 × 22 cm', image: '/new_product/sukoon-bag-orange.webp' },
    $setOnInsert: { name: 'الخيار ١', price: 297 }
  }, { upsert: true });
  await Product.updateOne({ _id: curvedId }, { $set: { name: 'Sukoon Max', size: '43 × 34 cm', price: 750 }, $setOnInsert: {
    optionNumber: 2, image: '/new_product/newproduct2-orange.webp'
  } }, { upsert: true });
}

seedCushions().catch(error => {
  console.error(error.name, 'Could not initialize the cushion catalog');
  process.exitCode = 1;
}).finally(() => mongoose.disconnect());
