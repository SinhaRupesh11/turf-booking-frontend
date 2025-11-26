import { useState } from 'react';
import TurfDetails from './screens/TurfDetails';
import BookingPage from './screens/BookingPage';
import { BookingProvider } from './context/BookingContext';

type Screen = 'turf-details' | 'booking';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('turf-details');

  return (
    <BookingProvider>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-md mx-auto bg-white shadow-xl min-h-screen">
          {currentScreen === 'turf-details' && (
            <TurfDetails onBookNow={() => setCurrentScreen('booking')} />
          )}
          {currentScreen === 'booking' && (
            <BookingPage onBack={() => setCurrentScreen('turf-details')} />
          )}
        </div>
      </div>
    </BookingProvider>
  );
}

export default App;
