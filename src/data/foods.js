const foods = [
  { id: 'dosa', name: 'Dosa', image: { emoji: '🥞' } },
  { id: 'idli', name: 'Idli', image: { emoji: '🍘' } },
  { id: 'biryani', name: 'Biryani', image: { emoji: '🍛' } },
  { id: 'pizza', name: 'Pizza', image: { emoji: '🍕' } },
  { id: 'pasta', name: 'Pasta', image: { emoji: '🍝' } },
  { id: 'burger', name: 'Burger', image: { emoji: '🍔' } },
  { id: 'noodles', name: 'Noodles', image: { emoji: '🍜' } },
  { id: 'momos', name: 'Momos', image: { emoji: '🥟' } },
  { id: 'sushi', name: 'Sushi', image: { emoji: '🍣' } },
  { id: 'tacos', name: 'Tacos', image: { emoji: '🌮' } },
  { id: 'shawarma', name: 'Shawarma', image: { emoji: '🌯' } },
  { id: 'chole-bhature', name: 'Chole Bhature', image: { emoji: '🫓' } },
  { id: 'sweets', name: 'Sweets', image: { emoji: '🍬' } },
  { id: 'cake', name: 'Cake', image: { emoji: '🎂' } },
  { id: 'coffee', name: 'Coffee', image: { emoji: '☕' } },
  { id: 'matcha', name: 'Matcha', image: { emoji: '🍵' } },
];

export function findFood(foodId) {
  return foods.find((food) => food.id === foodId);
}

export default foods;
