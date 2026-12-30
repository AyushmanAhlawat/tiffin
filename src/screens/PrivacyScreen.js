import InfoPage from '../components/InfoPage';

const paragraphs = [
  'Tiffin is a practice app. It has no server, so nothing you enter leaves your phone.',
  'In the phone’s secure storage, the app keeps three things. Your login: your account id, name, mobile number, email and how you logged in. The accounts registered on this phone, including any changes to the ready test account: account id, name, email and mobile number. And one delivery address for each account: its type, house or flat, street or area, landmark, city and pincode.',
  'In the app’s normal storage, it keeps your cart (the dishes and how many of each) and your favorite dishes, so they come back when you reopen the app.',
  'It also keeps your last 50 orders in normal storage, separately for each account: the order id, time, restaurant, dishes, prices, quantities, bill, payment method and status. Normal storage is not encrypted, so an order keeps only the address type, area and city. Your house or flat, landmark and pincode stay only in secure storage.',
  'OTPs, wrong tries, an unfinished change of mobile number and the order requests the pretend server has seen are kept only while the app is open. They are not saved.',
  'Logging out removes your login, cart and favorites. Registered accounts, saved addresses and orders stay on this phone, so they come back when you log in to the same account again. Another account never sees them.',
  'Removing your address on the Delivery address page deletes it from the phone, but your past orders keep their area and city. Uninstalling the app removes everything.',
];

export default function PrivacyScreen() {
  return <InfoPage title="Privacy Policy" paragraphs={paragraphs} />;
}
