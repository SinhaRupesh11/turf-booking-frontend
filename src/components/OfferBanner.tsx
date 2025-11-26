import { useState, useEffect } from 'react';

interface OfferBannerProps {
  code: string;
  discount: number;
  expiresAt?: Date;
}

export default function OfferBanner({ code, discount, expiresAt }: OfferBannerProps) {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    if (!expiresAt) return;

    const updateTime = () => {
      const now = new Date();
      const diff = expiresAt.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft('Expired');
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(`${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [expiresAt]);

  return (
    <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-lg p-3 mx-4 mb-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-bold text-gray-900">{code}</span>
        <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded-full font-semibold">
          {discount}% OFF
        </span>
      </div>
      {expiresAt && (
        <div className="text-xs text-teal-600 font-medium">
          {timeLeft !== 'Expired' ? `Ends in ${timeLeft}` : 'Offer Expired'}
        </div>
      )}
    </div>
  );
}
