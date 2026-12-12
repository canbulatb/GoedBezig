import { render } from '@testing-library/react';
import App from './App';

test('uygulama hatasız açılıyor', () => {
  const { container } = render(<App />);
  expect(container.firstChild).not.toBeNull();
});
