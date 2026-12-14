import { render, screen } from '@testing-library/react';
import App from './App';
import React from 'react';
import '@testing-library/jest-dom';

test('renders Six Nations Fixtures Tracker link', () => {
  render(<App />);
  const linkElement = screen.getByText(/six nations fixtures tracker/i);
  expect(linkElement).toBeInTheDocument();
});