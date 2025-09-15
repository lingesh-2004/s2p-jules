import React from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface TimeInputProps {
  value: string;
  onChange: (value: string) => void;
  period: 'AM' | 'PM';
  onPeriodChange: (period: 'AM' | 'PM') => void;
}

const TimeInput: React.FC<TimeInputProps> = ({ value, onChange, period, onPeriodChange }) => {
  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    // Allow only numbers and colons, and enforce HH:MM format
    const formatted = value
      .replace(/[^0-9:]/g, '')
      .replace(/:+/g, ':')
      .slice(0, 5);
    onChange(formatted);
  };

  return (
    <div className="flex items-center gap-2">
      <Input
        type="text"
        placeholder="HH:MM"
        value={value}
        onChange={handleTimeChange}
        className="rounded-xl"
      />
      <Select value={period} onValueChange={onPeriodChange}>
        <SelectTrigger className="w-[80px] rounded-xl">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="AM">AM</SelectItem>
          <SelectItem value="PM">PM</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default TimeInput;
