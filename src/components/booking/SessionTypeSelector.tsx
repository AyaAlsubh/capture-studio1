import { Check } from "lucide-react";

interface SessionType {
  id: string;
  label: string;
  price: string;
}

interface SessionTypeSelectorProps {
  sessionTypes: SessionType[];
  selectedType: string;
  onSelect: (type: string) => void;
}

const SessionTypeSelector = ({
  sessionTypes,
  selectedType,
  onSelect,
}: SessionTypeSelectorProps) => {
  return (
    <div>
      <label className="block text-lg font-semibold text-foreground mb-4">
        نوع الجلسة
      </label>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {sessionTypes.map((type) => (
          <button
            key={type.id}
            type="button"
            onClick={() => onSelect(type.id)}
            className={`p-4 rounded-xl border-2 transition-all duration-200 ${
              selectedType === type.id
                ? "border-primary bg-primary/10"
                : "border-border hover:border-primary/50"
            }`}
          >
            <div className="text-sm font-medium text-foreground mb-1">
              {type.label}
            </div>
            <div className="text-xs text-muted-foreground">
              {type.price} JOD
            </div>
            {selectedType === type.id && (
              <Check className="w-4 h-4 text-primary mt-2 mx-auto" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SessionTypeSelector;
