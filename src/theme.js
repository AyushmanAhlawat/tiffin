export const colors = {
  background: '#F5F0E8',
  primary: '#526747',
  accent: '#D95D39',
  text: '#292820',
  card: '#FFFFFF',
  onPrimary: '#FFFFFF',
  subtle: '#E8E9DC',
  border: '#E8E9DC',
  textLight: '#77776C',
  googleBorder: '#747775',
  googleText: '#1F1F1F',
};

export const fonts = {
  regular: 'Poppins-Regular',
  medium: 'Poppins-Medium',
  semiBold: 'Poppins-SemiBold',
  bold: 'Poppins-Bold',
  handwritten: 'Caveat-Bold',
};

export const spacing = { tiny: 4, small: 8, medium: 16, large: 24 };

export const fontSize = {
  small: 13,
  body: 15,
  medium: 16,
  price: 19,
  large: 19,
  heading: 22,
  title: 28,
  handwritten: 42,
  otpDigit: 22,
  emojiSmall: 32,
  emojiLarge: 56,
};

export const radius = { small: 8, medium: 16, large: 24, hero: 48, round: 999 };

export const shadow = {
  shadowColor: colors.text,
  shadowOpacity: 0.08,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
};

export const cardStyle = {
  padding: spacing.medium,
  borderRadius: radius.large,
  backgroundColor: colors.card,
  ...shadow,
};

export const sizes = {
  touch: 48,
  tabBar: 56,
  button: 52,
  icon: 22,
  smallIcon: 16,
  otpBox: 56,
  dishImage: 150,
  popularCard: 156,
  popularImage: 112,
  foodColumn: 68,
  foodImage: 60,
  thumbnail: 64,
  stepperWidth: 128,
  addButton: 40,
  vegMark: 16,
  vegDot: 8,
  avatar: 80,
  successCircle: 96,
  successIcon: 56,
  heroCurve: 800,
  heroCurveEdge: 48,
  leaf: 64,
};
