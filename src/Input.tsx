import type { ChangeEvent } from "react";

interface InputProps {
  placeholder: string;
  className?: string;
  labelText: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void; // Explicitly typed for text inputs
  error?: string; // Made optional since errors aren't always present
  value: string; // Added to make it a controlled component
  id: string; // Added to properly link label and input for accessibility
  type?: "text" | "number" | "password"; // Optional type prop defaulting to text
}

const Input = ({
  placeholder,
  className = "",
  labelText,
  onChange,
  error,
  value,
  id,
  type = "text",
}: InputProps) => {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {/* Linked label and input using htmlFor and id */}
      <label
        htmlFor={id}
        className="text-xs font-bold uppercase tracking-wider text-purple-950"
      >
        {labelText}
      </label>

      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full px-4 py-2.5 border rounded-lg outline-none transition-all text-sm
          ${
            error
              ? "border-red-500 focus:border-red-500"
              : "border-gray-300 focus:border-purple-600"
          }`}
      />

      {/* Conditional rendering for the error message */}
      {error && <span className="text-xs text-red-500 mt-0.5">{error}</span>}
    </div>
  );
};

export default Input;
