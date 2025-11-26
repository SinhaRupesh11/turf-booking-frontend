import { IoNavigateOutline } from 'react-icons/io5';

interface StickyBottomBarProps {
  onGetDirection?: () => void;
  onBookNow?: () => void;
}

export default function StickyBottomBar({ onGetDirection, onBookNow }: StickyBottomBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
      <div className="flex gap-3 max-w-md mx-auto">
        <button
          onClick={onGetDirection}
          className="flex-1 flex items-center justify-center gap-2 bg-white border-2 border-gray-900 text-gray-900 rounded-full py-3 font-semibold text-sm"
        >
          Get Direction
          <IoNavigateOutline className="w-5 h-5" />
        </button>
        <button
          onClick={onBookNow}
          className="flex-1 flex items-center justify-center bg-teal-500 text-white rounded-lg py-3 font-semibold hover:bg-teal-600 transition-all"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
