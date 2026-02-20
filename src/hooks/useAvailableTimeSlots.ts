import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

interface Booking {
  booking_time: string;
  duration: number;
}

// Available time slots from 9 AM to 9 PM
const ALL_TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
  "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"
];

const timeToMinutes = (time: string): number => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const isSlotAvailable = (
  slotTime: string,
  duration: number,
  existingBookings: Booking[]
): boolean => {
  const slotStart = timeToMinutes(slotTime);
  const slotEnd = slotStart + duration;
  
  // Check if slot ends after closing time (21:00 = 1260 minutes)
  if (slotEnd > 1260) return false;

  for (const booking of existingBookings) {
    const bookingStart = timeToMinutes(booking.booking_time);
    const bookingEnd = bookingStart + booking.duration;
    
    // Check for overlap
    if (slotStart < bookingEnd && slotEnd > bookingStart) {
      return false;
    }
  }
  
  return true;
};

export const useAvailableTimeSlots = (selectedDate: string, duration: number) => {
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAvailableSlots = async () => {
      if (!selectedDate || !duration) {
        setAvailableSlots([]);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const { data: bookings, error: fetchError } = await supabase
          .from("bookings")
          .select("booking_time, duration")
          .eq("booking_date", selectedDate)
          .neq("status", "cancelled");

        if (fetchError) throw fetchError;

        const available = ALL_TIME_SLOTS.filter((slot) =>
          isSlotAvailable(slot, duration, bookings || [])
        );

        setAvailableSlots(available);
      } catch (err) {
        console.error("Error fetching available slots:", err);
        setError("حدث خطأ في جلب الأوقات المتاحة");
        setAvailableSlots(ALL_TIME_SLOTS);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAvailableSlots();
  }, [selectedDate, duration]);

  return { availableSlots, isLoading, error };
};
