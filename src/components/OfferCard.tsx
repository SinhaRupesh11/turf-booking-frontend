import { IoTicketOutline } from 'react-icons/io5';

interface Offer {
  id: string;
  code: string;
  title: string;
  description: string;
}

interface OfferCardProps {
  offers: Offer[];
}

export default function OfferCard({ offers }: OfferCardProps) {
  if (!offers.length) return null;

  return (
    <div className="py-5 border-b border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Offers</h3>
      <div className="space-y-3">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="bg-teal-50 border border-teal-200 rounded-xl p-4"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                <IoTicketOutline className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 mb-1">{offer.code}</h4>
                <p className="text-sm text-gray-600">{offer.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
