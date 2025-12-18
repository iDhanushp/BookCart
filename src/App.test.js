import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Book Cart', () => {
  render(<App />);
  expect(screen.getByText(/book cart/i)).toBeInTheDocument();
});
