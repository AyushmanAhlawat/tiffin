import InfoPage from '../components/InfoPage';

const paragraphs = [
  'Tiffin is a practice app built for a skill assessment. It is not a real food delivery service.',
  'No food is cooked or delivered, and no payment is taken. Restaurants, dishes, prices and offers are made up for testing.',
  'There is no real server. The one-time password is always 123456, and the app checks it on your phone.',
  'Please do not enter details you want to keep private, and do not rely on the app for real orders.',
];

export default function TermsScreen() {
  return <InfoPage title="Terms of Service" paragraphs={paragraphs} />;
}
