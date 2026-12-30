import './App.css';
import { useState } from 'react';

function BookingForm() {
  const [date, setDate] = useState('');

  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState('none');
   const [confirmation, setConfirmation] = useState('');

 const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;  

  function handleSubmit(e) {
  e.preventDefault();

if (new Date(`${date}T${time}`) <= new Date()) {
  setConfirmation('Please choose a future date and time.');
  return;
}

  setConfirmation(`Table reserved for ${guests} guests on ${date} at ${time}.`);
}

  return (
   <>





      <form onSubmit={handleSubmit}>
        <label htmlFor="booking-date">Reservation date</label>
        <input id="booking-date" name="date" type="date" min={today}
          value={date}
          onChange={e => setDate(e.target.value)}
          required />

        <label htmlFor="booking-time">Reservation time</label>
        <select id="booking-time" name="time"
  value={time}
  onChange={e => setTime(e.target.value)}
  required>
          <option value="">Select a time</option>
          <option value="17:00">17:00</option>
          <option value="18:00">18:00</option>
          <option value="19:00">19:00</option>
          <option value="20:00">20:00</option>
        </select>

        <label htmlFor="guests">Number of guests</label>
        <input id="guests" name="guests" type="number"
          min="1" max="10" 
          
          value={guests}
onChange={e => setGuests(Number(e.target.value))}/>

        <label htmlFor="occasion">Occasion</label>

        <select id="occasion" name="occasion"
  value={occasion}
  onChange={e => setOccasion(e.target.value)}>


          <option value="none">No special occasion</option>
          <option value="birthday">Birthday</option>
          <option value="anniversary">Anniversary</option>
        </select>

        <button type="submit">Reserve a table</button>
      </form>

      <p role="status">{confirmation}</p>

</>
  );
}

export default BookingForm;
