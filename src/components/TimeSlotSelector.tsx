import { useState } from 'react';
import { IoSunnyOutline, IoCloudOutline, IoMoonOutline } from 'react-icons/io5';

interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
  price: number;
  period: string;
}

interface TimeSlotSelectorProps {
  slots: TimeSlot[];
  onSelectSlot?: (slot: TimeSlot) => void;
}

const periodIcons: Record<string, React.ReactNode> = {
  Morning: <IoSunnyOutline className="w-4 h-4" />,
  Noon: <IoSunnyOutline className="w-4 h-4" />,
  Evening: <IoCloudOutline className="w-4 h-4" />,
  Twilight: <IoMoonOutline className="w-4 h-4" />,
};

export default function TimeSlotSelector({ slots, onSelectSlot }: TimeSlotSelectorProps) {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState<string>('');

  const periods = Array.from(new Set(slots.map((s) => s.period)));
  const activePeriod = selectedPeriod || periods[0];
  const filteredSlots = slots.filter((s) => s.period === activePeriod);

  const handleSelect = (slot: TimeSlot) => {
    if (!slot.available) return;
    setSelectedSlot(slot.id);
    onSelectSlot?.(slot);
  };

  const countByPeriod = (period: string) => {
    return slots.filter((s) => s.period === period && s.available).length;
  };

  return (
    <div className="py-4 border-b border-gray-200">
      <div className="px-4 mb-3 flex items-center justify-between">
        <h3 className="text-base font-semibold text-gray-900">Select Time</h3>
        <span className="text-xs text-gray-500">
          {filteredSlots.filter((s) => s.available).length} slots available for today
        </span>
      </div>

      <div className="flex gap-2 overflow-x-auto px-4 mb-4 pb-2">
        {periods.map((period) => (
          <button
            key={period}
            onClick={() => setSelectedPeriod(period)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-full whitespace-nowrap transition-all flex-shrink-0 text-sm font-medium ${
              activePeriod === period
                ? 'bg-gray-900 text-white'
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            {periodIcons[period]}
            {period}
            <span className="ml-1 text-xs">{countByPeriod(period)}</span>
          </button>
        ))}
      </div>

      <div className="px-4">
        <div className="grid grid-cols-4 gap-2">
          {filteredSlots.map((slot) => (
            <button
              key={slot.id}
              onClick={() => handleSelect(slot)}
              disabled={!slot.available}
              className={`py-2.5 rounded-lg text-sm font-medium transition-all ${
                selectedSlot === slot.id
                  ? 'bg-gray-900 text-white'
                  : slot.available
                  ? 'bg-gray-50 text-gray-700 border border-gray-200 hover:border-gray-300'
                  : 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed'
              }`}
            >
              {slot.time}
            </button>
          ))}
        </div>
      </div>

      {selectedSlot && (
        <div className="px-4 mt-3 pt-3 border-t border-gray-100 flex justify-between items-center">
          <span className="text-sm text-gray-600">Selected Slot</span>
          <span className="text-sm font-semibold text-gray-900">
            {filteredSlots.find((s) => s.id === selectedSlot)?.time}
          </span>
        </div>
      )}
    </div>
  );
}
