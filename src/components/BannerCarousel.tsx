import { useState } from 'react';
import { IoChevronBackOutline, IoHeartOutline, IoShareSocialOutline } from 'react-icons/io5';

interface BannerCarouselProps {
  images: string[];
  onBack?: () => void;
}

export default function BannerCarousel({ images, onBack }: BannerCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div className="relative w-full h-64 bg-gray-200">
      <img
        src={images[currentIndex]}
        alt="Turf banner"
        className="w-full h-full object-cover"
      />

      <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
        <button
          onClick={onBack}
          className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md"
        >
          <IoChevronBackOutline className="w-6 h-6 text-gray-800" />
        </button>
        <div className="flex gap-2">
          <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md">
            <IoHeartOutline className="w-6 h-6 text-gray-800" />
          </button>
          <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md">
            <IoShareSocialOutline className="w-6 h-6 text-gray-800" />
          </button>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-1.5">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex ? 'bg-white w-6' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

      <div className="absolute bottom-4 right-4 bg-blue-500 text-white text-xs font-medium px-2 py-1 rounded">
        {currentIndex + 1} x {images.length}
      </div>
    </div>
  );
}
