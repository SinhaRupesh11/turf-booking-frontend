import { useState } from 'react';
import { IoLocationOutline, IoCheckmarkCircle, IoCallOutline } from 'react-icons/io5';
import BannerCarousel from '../components/BannerCarousel';
import RatingBadge from '../components/RatingBadge';
import FacilitiesTags from '../components/FacilitiesTags';
import SportsTabs from '../components/SportsTabs';
import OfferCard from '../components/OfferCard';
import ReviewItem from '../components/ReviewItem';
import MapPreview from '../components/MapPreview';
import StickyBottomBar from '../components/StickyBottomBar';
import { turfData } from '../data/turfData';

interface TurfDetailsProps {
  onBookNow: () => void;
}

export default function TurfDetails({ onBookNow }: TurfDetailsProps) {
  const [showFullAbout, setShowFullAbout] = useState(false);
  const [activeTab, setActiveTab] = useState('about');

  return (
    <div className="min-h-screen bg-white pb-24">
      <BannerCarousel images={turfData.images} />

      <div className="px-4 py-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h1 className="text-xl font-bold text-gray-900">{turfData.name}</h1>
              <IoCheckmarkCircle className="w-5 h-5 text-teal-500" />
            </div>
            <RatingBadge rating={turfData.rating} totalRatings={turfData.totalRatings} />
          </div>
        </div>

        <div className="flex items-start gap-2 mb-4">
          <IoLocationOutline className="w-5 h-5 text-gray-500 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-gray-600">{turfData.address}</p>
        </div>

        <div className="flex gap-3 mb-6">
          <button className="flex-1 flex items-center justify-center gap-2 bg-white border-2 border-gray-900 text-gray-900 rounded-xl py-3 font-semibold text-sm">
            Get Direction
          </button>
          <button className="w-12 h-12 flex items-center justify-center bg-gray-900 text-white rounded-xl">
            <IoCallOutline className="w-6 h-6" />
          </button>
        </div>

        <div className="flex gap-2 mb-5 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('about')}
            className={`px-6 py-3 font-medium text-sm rounded-t-xl transition-all ${
              activeTab === 'about'
                ? 'bg-gray-900 text-white'
                : 'bg-white text-gray-600'
            }`}
          >
            About
          </button>
          <button
            onClick={() => setActiveTab('policies')}
            className={`px-6 py-3 font-medium text-sm rounded-t-xl transition-all ${
              activeTab === 'policies'
                ? 'bg-gray-900 text-white'
                : 'bg-white text-gray-600'
            }`}
          >
            Policies
          </button>
        </div>

        {activeTab === 'about' && (
          <>
            <div className="mb-5 pb-5 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">About '{turfData.name}'</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {showFullAbout ? turfData.about : `${turfData.about.slice(0, 120)}...`}
                {!showFullAbout && (
                  <button
                    onClick={() => setShowFullAbout(true)}
                    className="text-teal-500 font-medium ml-1"
                  >
                    read more
                  </button>
                )}
              </p>
            </div>

            <div className="mb-5 pb-5 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Timings Information</h3>
              <div className="bg-gray-50 rounded-xl p-4 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Monday</span>
                <span className="text-sm text-gray-600">06:00 PM - 07:00 PM</span>
              </div>
            </div>

            <FacilitiesTags facilities={turfData.facilities} />

            <SportsTabs sports={turfData.sports} />

            <div className="my-5">
              <div className="bg-gray-100 rounded-xl overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg"
                  alt="Football field"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 text-center">
                  <h4 className="font-bold text-gray-900 text-base">Turf - Foot Ball & Cricket</h4>
                  <p className="text-sm text-gray-600">7v7</p>
                </div>
              </div>
            </div>

            <OfferCard offers={turfData.offers} />

            <ReviewItem reviews={turfData.reviews} />

            <MapPreview address={turfData.address} />
          </>
        )}

        {activeTab === 'policies' && (
          <div className="py-4">
            <p className="text-sm text-gray-600">Cancellation and refund policies will be displayed here.</p>
          </div>
        )}
      </div>

      <StickyBottomBar
        onGetDirection={() => console.log('Get Direction')}
        onBookNow={onBookNow}
      />
    </div>
  );
}
