import InfoPage from '../components/InfoPage';

const paragraphs = [
  'Tiffin is a practice app. It has no server, so nothing you enter leaves your phone.',
  'In the phone’s secure storage, the app keeps three things. Your login: your account id, name, mobile number, email and how you logged in. The accounts registered on this phone, including any changes to the ready test account: account id, name, email and mobile number. And one delivery address for each account: its type, house or flat, street or area, landmark, city and pincode.',
  'In the app’s normal storage, it keeps your cart (the dishes and how many of each) and your favorite dishes, so they come back when you reopen the app.',
  'OTPs, wrong tries and an unfinished change of mobile number are kept only while the app is open. They are not saved.',
  'Logging out removes your login, cart and favorites. Registered accounts and saved addresses stay on this phone, so your address comes back when you log in to the same account again. Another account never sees it.',
  'Removing your address on the Delivery address page deletes it from the phone. Uninstalling the app removes everything.',
];

export default function PrivacyScreen() {
  return <InfoPage title="Privacy Policy" paragraphs={paragraphs} />;
}
