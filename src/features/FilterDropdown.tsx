import React, { useEffect, useRef, useState } from "react";

interface FilterDropdownProps {
  label: string;
  options: string[];
  selected: string | null;
  onSelect: (value: string | null) => void;
}

const FilterDropdown: React.FC<FilterDropdownProps> = ({
  label,
  options,
  selected,
  onSelect,
}) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="px-3 py-2 border rounded-md bg-gray-100 hover:bg-gray-200"
      >
        {selected || label}
      </button>

      {open && (
        <div className="absolute mt-1 w-40 bg-white shadow-md rounded border z-10">
          <ul className="p-1">
            <li
              className="px-3 py-2 cursor-pointer hover:bg-gray-100 rounded"
              onClick={() => {
                onSelect(null);
                setOpen(false);
              }}
            >
              Clear
            </li>
            {options.map((option) => (
              <li
                key={option}
                className="px-3 py-2 cursor-pointer hover:bg-gray-100 rounded"
                onClick={() => {
                  onSelect(option);
                  setOpen(false);
                }}
              >
                {option}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default FilterDropdown;
