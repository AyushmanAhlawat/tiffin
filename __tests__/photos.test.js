import foods from '../src/data/foods';
import products from '../src/data/products';
import restaurants from '../src/data/restaurants';

const NON_VEG_PHOTOS = ['chicken-shawarma', 'butter-chicken', 'chicken-biryani', 'burrito', 'ramen'];

function photoName(image) {
  return image.testUri?.split('/').pop().replace('.jpg', '') ?? null;
}

test('no veg dish and no pure veg restaurant shows a non-veg photo', () => {
  const vegImages = [
    ...products.filter((product) => product.isVeg).map((product) => product.image),
    ...restaurants.filter((restaurant) => restaurant.isPureVeg).map((restaurant) => restaurant.image),
  ];
  expect(vegImages.map(photoName).filter((name) => NON_VEG_PHOTOS.includes(name))).toEqual([]);
});

test('every food, restaurant and dish has a photo', () => {
  expect([...foods, ...restaurants, ...products].filter((item) => photoName(item.image) === null)).toEqual([]);
});
