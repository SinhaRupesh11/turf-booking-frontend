import { IoCarOutline, IoWaterOutline, IoFootballOutline, IoFlashOutline } from 'react-icons/io5';

const facilityIcons: Record<string, React.ReactNode> = {
  parking: <IoCarOutline className="w-5 h-5" />,
  water: <IoWaterOutline className="w-5 h-5" />,
  ball: <IoFootballOutline className="w-5 h-5" />,
  nightlight: <IoFlashOutline className="w-5 h-5" />,
};

interface FacilitiesTagsProps {
  facilities: Array<{ id: string; name: string; icon: string }>;
}

export default function FacilitiesTags({ facilities }: FacilitiesTagsProps) {
  return (
    <div className="py-5 border-b border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Facilities</h3>
      <div className="flex flex-wrap gap-2">
        {facilities.map((facility) => (
          <div
            key={facility.id}
            className="inline-flex items-center gap-2 bg-gray-50 rounded-full px-4 py-2.5 border border-gray-200"
          >
            {facilityIcons[facility.icon]}
            <span className="text-sm font-medium text-gray-700">{facility.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
