import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('displays the reservation form', () => {
  render(<App />);
  expect(screen.getByLabelText('Reservation date')).toBeInTheDocument();
  expect(screen.getByLabelText('Number of guests')).toBeInTheDocument();
});

test('confirms a valid reservation', () => {
  render(<App />);

  fireEvent.change(screen.getByLabelText('Reservation date'), {
    target: { value: '2099-01-15' }
  });

  fireEvent.change(screen.getByLabelText('Reservation time'), {
    target: { value: '18:00' }
  });

  fireEvent.click(screen.getByRole('button', { name: 'Reserve a table' }));

  expect(screen.getByRole('status')).toHaveTextContent(
    'Table reserved for 2 guests on 2099-01-15 at 18:00.'
  );
});

test('rejects an invalid number of guests', () => {
  render(<App />);
  const guests = screen.getByLabelText('Number of guests');

  fireEvent.change(guests, { target: { value: '11' } });
  expect(guests).toBeInvalid();

  fireEvent.change(guests, { target: { value: '2' } });
  expect(guests).toBeValid();
});