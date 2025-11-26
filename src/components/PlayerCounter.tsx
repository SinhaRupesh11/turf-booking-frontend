import { useState } from 'react';
import { IoAddOutline, IoRemoveOutline } from 'react-icons/io5';

interface PlayerCounterProps {
  min?: number;
  max?: number;
  pricePerPlayer?: number;
  basePrice?: number;
  onCountChange?: (count: number, total: number) => void;
}

export default function PlayerCounter({
  min = 1,
  max = 20,
  pricePerPlayer = 240,
  basePrice = 1200,
  onCountChange,
}: PlayerCounterProps) {
  const [count, setCount] = useState(min);

  const totalPrice = basePrice + pricePerPlayer * (count - 1);

  const increment = () => {
    if (count < max) {
      const newCount = count + 1;
      setCount(newCount);
      onCountChange?.(newCount, basePrice + pricePerPlayer * (newCount - 1));
    }
  };

  const decrement = () => {
    if (count > min) {
      const newCount = count - 1;
      setCount(newCount);
      onCountChange?.(newCount, basePrice + pricePerPlayer * (newCount - 1));
    }
  };

  return (
    <div className="py-4 border-b border-gray-200 px-4">
      <h3 className="text-base font-semibold text-gray-900 mb-4">Select Players Count</h3>
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={decrement}
          disabled={count <= min}
          className={`w-10 h-10 rounded-lg flex items-center justify-center border-2 transition-all ${
            count <= min
              ? 'border-gray-200 text-gray-300 cursor-not-allowed bg-gray-50'
              : 'border-gray-900 text-gray-900 hover:bg-gray-50'
          }`}
        >
          <IoRemoveOutline className="w-5 h-5" />
        </button>
        <div className="text-center">
          <div className="text-3xl font-bold text-gray-900">{count}</div>
          <div className="text-xs text-gray-500">Players</div>
        </div>
        <button
          onClick={increment}
          disabled={count >= max}
          className={`w-10 h-10 rounded-lg flex items-center justify-center border-2 transition-all ${
            count >= max
              ? 'border-gray-200 text-gray-300 cursor-not-allowed bg-gray-50'
              : 'border-gray-900 text-gray-900 hover:bg-gray-50'
          }`}
        >
          <IoAddOutline className="w-5 h-5" />
        </button>
      </div>

      <div className="bg-gray-50 rounded-lg p-3">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">Total Amount</span>
          <span className="text-2xl font-bold text-gray-900">₹{totalPrice}</span>
        </div>
        <button className="text-xs text-blue-600 font-medium">
          View Price Breakdown
        </button>
      </div>
    </div>
  );
}
