'use client';

import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { useTimezone } from '@/contexts/timezone.context';
import { formatInTimeZone } from 'date-fns-tz';
import { es } from 'date-fns/locale';

export const TimezoneClock = () => {
  const { timezone } = useTimezone();
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    setCurrentTime(new Date());

    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const dateLocale = es;

  const validTimezone = timezone || 'UTC';

  let formattedTime = '--:--:--';
  let formattedDate = '--';
  let timeZoneName = validTimezone;

  if (mounted && currentTime instanceof Date && !isNaN(currentTime.getTime())) {
    try {
      formattedTime = formatInTimeZone(currentTime, validTimezone, 'HH:mm:ss');
      formattedDate = formatInTimeZone(currentTime, validTimezone, 'PPP', {
        locale: dateLocale,
      });

      if (typeof window !== 'undefined') {
        try {
          const parts = Intl.DateTimeFormat('en-US', {
            timeZone: validTimezone,
            timeZoneName: 'short',
          }).formatToParts(currentTime);

          timeZoneName = parts.find((part) => part.type === 'timeZoneName')?.value || validTimezone;
        } catch (error) {
          console.error('Error getting timezone name:', error);
          timeZoneName = validTimezone;
        }
      }
    } catch (error) {
      console.error('Error formatting date/time:', error);
    }
  }

  return (
    <div className="flex items-center gap-2 text-sm text-gray-600">
      <Clock className="h-4 w-4" />
      <span className="font-medium">Hora Actual:</span>
      <span className="font-mono" suppressHydrationWarning>
        {formattedTime}
      </span>
      <span className="text-gray-500">({timeZoneName})</span>
      <span className="text-gray-400">•</span>
      <span className="text-gray-500" suppressHydrationWarning>
        {formattedDate}
      </span>
    </div>
  );
};
