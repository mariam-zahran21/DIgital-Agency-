import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the CodeHer branding and primary CTA', () => {
  render(<App />);

  const homeLinks = screen.getAllByRole('link', { name: /codeher home/i });
  expect(homeLinks.length).toBeGreaterThan(0);

  const connectLinks = screen.getAllByRole('link', { name: /connect/i });
  expect(connectLinks.length).toBeGreaterThan(0);
});
