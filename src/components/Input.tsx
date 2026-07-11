import type { ChangeEvent } from "react";

interface InputProps {
  placeholder: string;
  className?: string;
  labelText: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  value: string;
  id: string;
  type?: "text" | "number" | "password";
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
    <div className={`flex flex-col gap-1.5 xl:gap-2.5 w-full ${className}`}>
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

      {error && <span className="text-xs text-red-500 mt-0.5">{error}</span>}
    </div>
  );
};

export default Input;
