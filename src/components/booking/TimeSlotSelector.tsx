import { Clock, Loader2 } from "lucide-react";

interface TimeSlotSelectorProps {
  availableSlots: string[];
  selectedTime: string;
  onSelect: (time: string) => void;
  isLoading: boolean;
  hasDateSelected: boolean;
  hasDurationSelected: boolean;
}

const formatTime = (time: string): string => {
  const [hours, minutes] = time.split(":");
  const hour = parseInt(hours);
  const period = hour >= 12 ? "م" : "ص";
  const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
  return `${displayHour}:${minutes} ${period}`;
};

const TimeSlotSelector = ({
  availableSlots,
  selectedTime,
  onSelect,
  isLoading,
  hasDateSelected,
  hasDurationSelected,
}: TimeSlotSelectorProps) => {
  if (!hasDateSelected || !hasDurationSelected) {
    return (
      <div>
        <label className="block text-lg font-semibold text-foreground mb-4">
          الوقت المتاح
        </label>
        <div className="p-8 rounded-xl border-2 border-dashed border-border text-center">
          <Clock className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
          <p className="text-muted-foreground">
            {!hasDurationSelected 
              ? "اختر مدة الجلسة أولاً" 
              : "اختر التاريخ لعرض الأوقات المتاحة"}
          </p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div>
        <label className="block text-lg font-semibold text-foreground mb-4">
          الوقت المتاح
        </label>
        <div className="p-8 rounded-xl border-2 border-dashed border-border text-center">
          <Loader2 className="w-8 h-8 text-primary mx-auto mb-2 animate-spin" />
          <p className="text-muted-foreground">جاري تحميل الأوقات المتاحة...</p>
        </div>
      </div>
    );
  }

  if (availableSlots.length === 0) {
    return (
      <div>
        <label className="block text-lg font-semibold text-foreground mb-4">
          الوقت المتاح
        </label>
        <div className="p-8 rounded-xl border-2 border-dashed border-destructive/50 bg-destructive/5 text-center">
          <Clock className="w-8 h-8 text-destructive mx-auto mb-2" />
          <p className="text-destructive font-medium">
            لا توجد أوقات متاحة في هذا اليوم
          </p>
          <p className="text-muted-foreground text-sm mt-1">
            يرجى اختيار تاريخ آخر
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <label className="block text-lg font-semibold text-foreground mb-4">
        الوقت المتاح
        <span className="text-sm font-normal text-muted-foreground mr-2">
          ({availableSlots.length} وقت متاح)
        </span>
      </label>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
        {availableSlots.map((slot) => (
          <button
            key={slot}
            type="button"
            onClick={() => onSelect(slot)}
            className={`p-3 rounded-lg border-2 transition-all duration-200 text-center ${
              selectedTime === slot
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border hover:border-primary/50 hover:bg-primary/5"
            }`}
          >
            <span className="font-medium text-sm">{formatTime(slot)}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TimeSlotSelector;
