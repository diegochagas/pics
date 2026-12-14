import React from 'react';
import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('renders the image search field with no results yet', () => {
  const { container } = render(<App />);
  expect(screen.getByPlaceholderText('Image Search')).toBeTruthy();
  expect(container.querySelectorAll('.image-list img')).toHaveLength(0);
});
