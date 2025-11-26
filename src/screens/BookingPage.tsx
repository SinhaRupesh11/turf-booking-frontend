import { useState } from 'react';
import { IoChevronBackOutline } from 'react-icons/io5';
import DateSelector from '../components/DateSelector';
import TimeSlotSelector from '../components/TimeSlotSelector';
import CourtSelector from '../components/CourtSelector';
import PlayerCounter from '../components/PlayerCounter';
import OfferBanner from '../components/OfferBanner';
import { bookingData } from '../data/bookingData';

interface BookingPageProps {
  onBack: () => void;
}

export default function BookingPage({ onBack }: BookingPageProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<any>(null);
  const [selectedCourt, setSelectedCourt] = useState<any>(null);
  const [playerCount, setPlayerCount] = useState(2);
  const [pricePerPlayer, setPricePerPlayer] = useState(1200);

  const totalPrice = pricePerPlayer * playerCount;

  const handlePlayerChange = (count: number, total: number) => {
    setPlayerCount(count);
    setPricePerPlayer(Math.floor(total / count));
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-40">
      <div className="sticky top-0 bg-white border-b border-gray-200 z-20 shadow-sm">
        <div className="flex items-center gap-4 px-4 py-4">
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center"
          >
            <IoChevronBackOutline className="w-6 h-6 text-gray-900" />
          </button>
          <div>
            <h1 className="text-base font-bold text-gray-900">Xciteplay Club</h1>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto">
        <DateSelector onSelectDate={setSelectedDate} />

        <TimeSlotSelector
          slots={bookingData.timeSlots}
          onSelectSlot={setSelectedSlot}
        />

        <CourtSelector
          courts={bookingData.courts}
          onSelectCourt={setSelectedCourt}
        />

        <PlayerCounter
          min={2}
          max={20}
          pricePerPlayer={240}
          basePrice={1200}
          onCountChange={handlePlayerChange}
        />

        <OfferBanner
          code="390 x 2261 Hug"
          discount={15}
          expiresAt={new Date(Date.now() + 5 * 60 * 1000)}
        />
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-xl">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-xs text-gray-500 mb-1">Total Amount</p>
              <p className="text-2xl font-bold text-gray-900">₹{totalPrice}</p>
              <p className="text-xs text-gray-500 mt-1">
                ₹{pricePerPlayer} per player
              </p>
            </div>
            <button
              disabled={!selectedSlot || !selectedCourt || !selectedDate}
              className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${
                selectedSlot && selectedCourt && selectedDate
                  ? 'bg-teal-500 text-white hover:bg-teal-600'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              Book Now
              <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
