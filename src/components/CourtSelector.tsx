import { useState } from 'react';
import { IoCheckmarkCircle } from 'react-icons/io5';

interface Court {
  id: string;
  name: string;
  type: string;
  image: string;
}

interface CourtSelectorProps {
  courts: Court[];
  onSelectCourt?: (court: Court) => void;
}

export default function CourtSelector({ courts, onSelectCourt }: CourtSelectorProps) {
  const [selectedCourt, setSelectedCourt] = useState<string | null>(null);

  const handleSelect = (court: Court) => {
    setSelectedCourt(court.id);
    onSelectCourt?.(court);
  };

  return (
    <div className="py-4 border-b border-gray-200">
      <h3 className="text-base font-semibold text-gray-900 mb-3 px-4">Select Court</h3>
      <div className="space-y-3 px-4">
        {courts.map((court) => (
          <button
            key={court.id}
            onClick={() => handleSelect(court)}
            className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
              selectedCourt === court.id
                ? 'border-teal-500 bg-teal-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                selectedCourt === court.id
                  ? 'border-teal-500 bg-teal-500'
                  : 'border-gray-300 bg-white'
              }`}
            >
              {selectedCourt === court.id && (
                <IoCheckmarkCircle className="w-4 h-4 text-white" />
              )}
            </div>
            <div className="text-left flex-1">
              <h4 className="text-sm font-semibold text-gray-900">{court.name}</h4>
              <p className="text-xs text-gray-500">{court.type}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
