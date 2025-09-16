import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  icon?: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "white" | "outline" | "text";
  size?: "sm" | "md" | "lg";
  className?: string;
};

export default function Button({
  children,
  icon,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  className = "",
}: ButtonProps) {
  // Variant styles
 const variantClasses: Record<string, string> = {
  primary: "bg-primary-blue text-white hover:bg-secondary",
  secondary: "bg-gray-100 text-gray-800 hover:bg-gray-200",
  outline: "border border-gray-300 text-gray-700 hover:bg-gray-50", // <-- for Clear
  white: "bg-white text-gray-800 hover:bg-gray-100",
};

  // Size styles
  const sizeClasses: Record<string, string> = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-5 py-3 text-lg",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`flex items-center gap-2 rounded-md shadow-sm transition-all duration-200 cursor-pointer transform ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {icon && <span className="flex items-center">{icon}</span>}
      {children}
    </button>
  );
}
