import InfoPage from '../components/InfoPage';

const paragraphs = [
  'Tiffin is a practice app. It has no server, so nothing you enter leaves your phone.',
  'In the phone’s secure storage, the app keeps your login (name, mobile number and email) and the accounts registered on this phone.',
  'In the app’s normal storage, it keeps your cart and your favorite dishes, so they come back when you reopen the app.',
  'Logging out removes your login, cart and favorites. Registered accounts stay on this phone so you can log in again. Uninstalling the app removes everything.',
];

export default function PrivacyScreen() {
  return <InfoPage title="Privacy Policy" paragraphs={paragraphs} />;
}
