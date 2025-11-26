import { IoNavigateOutline } from 'react-icons/io5';

interface MapViewProps {
  lat?: number;
  lng?: number;
  address: string;
  onGetDirection?: () => void;
}

export default function MapView({ lat = 21.1458, lng = 79.0882, address, onGetDirection }: MapViewProps) {
  const mapUrl = `https://maps.googleapis.com/maps/api/staticmap?center=${lat},${lng}&zoom=15&size=400x250&markers=color:red%7C${lat},${lng}&key=AIzaSyDummyKey`;

  return (
    <div className="py-4">
      <h3 className="text-base font-semibold text-gray-900 mb-3 px-4">Map View</h3>
      <div className="mx-4 rounded-xl overflow-hidden bg-gray-200 relative">
        <div className="w-full h-48 bg-gradient-to-br from-blue-100 via-blue-50 to-gray-100 flex items-center justify-center relative">
          <div className="absolute inset-0 opacity-20">
            <svg className="w-full h-full" viewBox="0 0 400 250">
              <path d="M 0 100 Q 100 50 200 100 T 400 100" stroke="currentColor" fill="none" className="text-blue-300" />
              <path d="M 0 150 Q 100 100 200 150 T 400 150" stroke="currentColor" fill="none" className="text-blue-300" />
              <rect x="50" y="80" width="80" height="60" fill="none" stroke="currentColor" className="text-gray-300" />
              <rect x="270" y="60" width="70" height="80" fill="none" stroke="currentColor" className="text-gray-300" />
            </svg>
          </div>
          <div className="text-4xl text-red-500 drop-shadow-lg">📍</div>
        </div>
      </div>
      <button
        onClick={onGetDirection}
        className="w-full -mx-4 mt-3 px-4 py-3 bg-gray-900 text-white rounded-full font-semibold flex items-center justify-center gap-2 transition-all hover:bg-gray-800"
      >
        Get Direction
        <IoNavigateOutline className="w-5 h-5" />
      </button>
      <div className="mt-3 px-4">
        <p className="text-xs text-gray-500 mb-1">Address</p>
        <p className="text-sm text-gray-700">{address}</p>
      </div>
    </div>
  );
}
