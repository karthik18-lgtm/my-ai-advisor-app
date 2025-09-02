const catalog = require('./catalog.json');

export const PRODUCT_CATALOG = catalog.map((item, index) => ({
  id: (index + 1).toString(),
  name: item.product_name,
  description: item.description,
  price: item.price,
  brand: item.brand,
  category: item.category,
}));
