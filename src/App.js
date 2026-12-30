
import './App.css';
import BookingForm from './BookingForm';

function App() {
  return (
    <div className="App">
      <header>
        <h1>🍋 Little Lemon</h1>
        <p>Mediterranean Restaurant | Chicago</p>
      </header>
      <main>
        <h2>Reserve a table</h2>
        <BookingForm />
      </main>
      <footer>
        <p>© Little Lemon Restaurant</p>
      </footer>
    </div>
  );
}

export default App;