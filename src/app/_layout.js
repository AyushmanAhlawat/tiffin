import { Provider } from 'react-redux';
import AppNavigator from '../components/AppNavigator';
import { store } from '../store';

export default function RootLayout() {
  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );
}
