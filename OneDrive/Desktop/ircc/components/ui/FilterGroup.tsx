"use client";

import { useId } from "react";

interface Props {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  /** Lays the options out in a row, for use above a listing. */
  inline?: boolean;
  allLabel?: string;
  hideLabel?: boolean;
}

/** A set of radio buttons drawn as text. The point marks the current choice. */
export function FilterGroup({ label, options, value, onChange, inline, allLabel = "All", hideLabel }: Props) {
  const name = useId();
  return (
    <fieldset className={inline ? "filter filter--inline" : "filter"}>
      <legend className={hideLabel ? "sr-only" : "label"}>{label}</legend>
      <div className="filter__options">
        {["", ...options].map((option) => (
          <label key={option || "all"} className="filter__option">
            <input
              type="radio"
              className="sr-only"
              name={name}
              checked={value === option}
              onChange={() => onChange(option)}
            />
            <span>{option || allLabel}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
