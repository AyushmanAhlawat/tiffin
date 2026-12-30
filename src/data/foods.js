const foods = [
  { id: 'dosa', name: 'Dosa', image: require('../../assets/food/masala-dosa.jpg') },
  { id: 'idli', name: 'Idli', image: require('../../assets/food/idli.jpg') },
  { id: 'biryani', name: 'Biryani', image: require('../../assets/food/veg-biryani.jpg') },
  { id: 'pizza', name: 'Pizza', image: require('../../assets/food/margherita-pizza.jpg') },
  { id: 'pasta', name: 'Pasta', image: require('../../assets/food/penne-pasta.jpg') },
  { id: 'burger', name: 'Burger', image: require('../../assets/food/burger.jpg') },
  { id: 'noodles', name: 'Noodles', image: require('../../assets/food/hakka-noodles.jpg') },
  { id: 'momos', name: 'Momos', image: require('../../assets/food/veg-momos.jpg') },
  { id: 'sushi', name: 'Sushi', image: require('../../assets/food/veg-maki.jpg') },
  { id: 'tacos', name: 'Tacos', image: require('../../assets/food/veg-tacos.jpg') },
  { id: 'shawarma', name: 'Shawarma', image: require('../../assets/food/chicken-shawarma.jpg') },
  { id: 'chole-bhature', name: 'Chole Bhature', image: require('../../assets/food/chole-bhature.jpg') },
  { id: 'sweets', name: 'Sweets', image: require('../../assets/food/kaju-katli.jpg') },
  { id: 'cake', name: 'Cake', image: require('../../assets/food/chocolate-cake.jpg') },
  { id: 'coffee', name: 'Coffee', image: require('../../assets/food/iced-coffee.jpg') },
  { id: 'matcha', name: 'Matcha', image: require('../../assets/food/matcha-latte.jpg') },
];

export function findFood(foodId) {
  return foods.find((food) => food.id === foodId);
}

export default foods;
