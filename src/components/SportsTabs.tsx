import { useState } from 'react';
import { IoFootballOutline } from 'react-icons/io5';
import { GiCricketBat, GiTennisBall } from 'react-icons/gi';

const sportIcons: Record<string, React.ReactNode> = {
  football: <IoFootballOutline className="w-5 h-5" />,
  cricket: <GiCricketBat className="w-5 h-5" />,
  pickleball: <GiTennisBall className="w-5 h-5" />,
};

interface Sport {
  id: string;
  name: string;
  icon: string;
}

interface SportsTabsProps {
  sports: Sport[];
  onSelectSport?: (sportId: string) => void;
}

export default function SportsTabs({ sports, onSelectSport }: SportsTabsProps) {
  const [selectedSport, setSelectedSport] = useState(sports[0]?.id || '');

  const handleSelect = (sportId: string) => {
    setSelectedSport(sportId);
    onSelectSport?.(sportId);
  };

  return (
    <div className="py-5 border-b border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Available Sports & Types</h3>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {sports.map((sport) => (
          <button
            key={sport.id}
            onClick={() => handleSelect(sport.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-medium text-sm whitespace-nowrap transition-all ${
              selectedSport === sport.id
                ? 'bg-gray-900 text-white'
                : 'bg-gray-50 text-gray-700 border border-gray-200'
            }`}
          >
            {sportIcons[sport.icon]}
            {sport.name}
          </button>
        ))}
      </div>
    </div>
  );
}
