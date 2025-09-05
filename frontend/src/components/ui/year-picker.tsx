import * as React from "react";

interface YearPickerProps {
  value?: number | string;
  onChange: (year: string) => void;
  minYear?: number;
  maxYear?: number;
  className?: string;
}

export const YearPicker: React.FC<YearPickerProps> = ({
  value,
  onChange,
  minYear = 1950,
  maxYear = new Date().getFullYear() + 10,
  className = "",
}) => {
  const years = [];
  for (let y = maxYear; y >= minYear; y--) {
    years.push(y);
  }
  return (
    <select
      className={className + " profile-input"}
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="" disabled>
        Select Year
      </option>
      {years.map((year) => (
        <option key={year} value={year}>
          {year}
        </option>
      ))}
    </select>
  );
};
