import React from "react";

export interface InputFieldProps {
  label: string;
  placeholder?: string;
  helperText?: string;
  error?: string;
  disabled?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  placeholder,
  helperText,
  error,
  disabled = false,
  variant = "outlined",
  size = "md",
}) => {
  const baseStyles =
    "rounded-md border px-3 w-full focus:outline-none focus:ring-2 transition-colors";
  const variants = {
    filled: "bg-gray-100 border-gray-300 focus:ring-blue-400",
    outlined: "border-gray-400 focus:ring-blue-400",
    ghost: "border-transparent bg-transparent focus:ring-blue-400",
  };
  const sizes = {
    sm: "text-sm py-1",
    md: "text-base py-2",
    lg: "text-lg py-3",
  };

  return (
    <div className="flex flex-col gap-1 w-full sm:w-80 md:w-96">
      <label className="font-medium truncate">{label}</label>
      <input
        placeholder={placeholder}
        disabled={disabled}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${
          error ? "border-red-500 focus:ring-red-400" : ""
        } ${disabled ? "bg-gray-200 cursor-not-allowed" : ""}`}
      />
      {error ? (
        <small className="text-red-500 truncate">{error}</small>
      ) : (
        helperText && <small className="text-gray-500 truncate">{helperText}</small>
      )}
    </div>
  );
};

export default InputField;



