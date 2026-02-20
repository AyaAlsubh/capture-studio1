import { Clock } from "lucide-react";

interface Duration {
  id: string;
  label: string;
}

interface DurationSelectorProps {
  durations: Duration[];
  selectedDuration: string;
  onSelect: (duration: string) => void;
}

const DurationSelector = ({
  durations,
  selectedDuration,
  onSelect,
}: DurationSelectorProps) => {
  return (
    <div>
      <label className="block text-lg font-semibold text-foreground mb-4">
        مدة الجلسة
      </label>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {durations.map((duration) => (
          <button
            key={duration.id}
            type="button"
            onClick={() => onSelect(duration.id)}
            className={`p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-center gap-2 ${
              selectedDuration === duration.id
                ? "border-primary bg-primary/10"
                : "border-border hover:border-primary/50"
            }`}
          >
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span className="font-medium text-foreground">
              {duration.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default DurationSelector;
