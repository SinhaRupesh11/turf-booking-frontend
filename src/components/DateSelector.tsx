import { useState, useMemo } from 'react';
import { IoChevronBackOutline, IoChevronForwardOutline } from 'react-icons/io5';

interface DateSelectorProps {
  onSelectDate?: (date: Date) => void;
}

export default function DateSelector({ onSelectDate }: DateSelectorProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();

  const calendarDays = useMemo(() => {
    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(currentDate.getFullYear(), currentDate.getMonth(), i));
    }
    return days;
  }, [currentDate, daysInMonth, firstDayOfMonth]);

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    onSelectDate?.(date);
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const isToday = (date: Date | null) => {
    if (!date) return false;
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const isSelected = (date: Date | null) => {
    if (!date || !selectedDate) return false;
    return (
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear()
    );
  };

  return (
    <div className="py-4 border-b border-gray-200">
      <h3 className="text-base font-semibold text-gray-900 mb-1 px-4">Select Date</h3>
      <p className="text-sm text-teal-600 mb-3 px-4">{monthName}</p>

      <div className="flex items-center justify-between px-4 mb-3">
        <button
          onClick={prevMonth}
          className="w-8 h-8 flex items-center justify-center"
        >
          <IoChevronBackOutline className="w-5 h-5 text-gray-600" />
        </button>
        <p className="text-sm font-medium text-gray-600">{monthName}</p>
        <button
          onClick={nextMonth}
          className="w-8 h-8 flex items-center justify-center"
        >
          <IoChevronForwardOutline className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="px-4">
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((day) => (
            <div key={day} className="text-center text-xs font-medium text-gray-400 py-1">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((date, index) => (
            <div key={index}>
              {date ? (
                <button
                  onClick={() => handleDateSelect(date)}
                  className={`w-full aspect-square rounded-lg text-sm font-medium transition-all flex items-center justify-center ${
                    isSelected(date)
                      ? 'bg-teal-500 text-white'
                      : isToday(date)
                      ? 'bg-teal-50 text-teal-600 border border-teal-200'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {date.getDate()}
                </button>
              ) : (
                <div className="w-full aspect-square" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
