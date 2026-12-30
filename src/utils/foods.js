import foods from '../data/foods';
import products from '../data/products';

export function getMenuFoods(vegOnly) {
  return foods.filter((food) =>
    products.some((product) => product.foodId === food.id && (!vegOnly || product.isVeg)),
  );
}

export function getFoodColumns(menuFoods) {
  const columns = [];
  for (let index = 0; index < menuFoods.length; index += 2) {
    columns.push(menuFoods.slice(index, index + 2));
  }
  return columns;
}
