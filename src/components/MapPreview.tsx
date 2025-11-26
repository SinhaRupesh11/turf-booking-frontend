import { IoLocationOutline } from 'react-icons/io5';

interface MapPreviewProps {
  address: string;
}

export default function MapPreview({ address }: MapPreviewProps) {
  return (
    <div className="py-5">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Location</h3>
      <div className="bg-gray-200 rounded-xl overflow-hidden h-40 relative">
        <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
          <IoLocationOutline className="w-12 h-12 text-gray-600" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-white p-3">
          <p className="text-xs text-gray-600">{address}</p>
        </div>
      </div>
    </div>
  );
}
