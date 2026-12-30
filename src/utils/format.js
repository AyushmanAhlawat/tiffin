const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatPrice(amount) {
  return `₹${amount}`;
}

export function formatDateTime(timestamp) {
  const date = new Date(timestamp);
  const hours = date.getHours() % 12 === 0 ? 12 : date.getHours() % 12;
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const period = date.getHours() < 12 ? 'AM' : 'PM';

  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}, ${hours}:${minutes} ${period}`;
}
