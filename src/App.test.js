import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('displays Hello World', () => {
    render(<App />);
    expect(screen.getByText('Hello World!')).toBeTruthy();
});

test('increments the counter', () => {
    render(<App />);
    fireEvent.click(screen.getByText('Click Me'));
    expect(screen.getByText('Count: 1')).toBeTruthy();
});

test('filters items by search', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Search'), {
        target: { value: 'apple' }
    });

    expect(screen.getByText('Apple')).toBeTruthy();
    expect(screen.queryByText('Carrot')).toBeNull();
});

test('combines search and category filters', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Search'), {
        target: { value: 'apple' }
    });

    fireEvent.click(screen.getByRole('button', { name: 'All' }));
    fireEvent.click(screen.getByText('Vegetables'));

    expect(screen.getByText('No items found.')).toBeTruthy();
});