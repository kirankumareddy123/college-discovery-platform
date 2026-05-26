import React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?:
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "error"
    | "info";
  size?: "sm" | "md";
  children: React.ReactNode;
}

const variantStyles = {
  primary: "bg-blue-100 text-blue-800",
  secondary: "bg-gray-100 text-gray-800",
  success: "bg-green-100 text-green-800",
  warning: "bg-yellow-100 text-yellow-800",
  error: "bg-red-100 text-red-800",
  info: "bg-cyan-100 text-cyan-800",
};

const sizeStyles = {
  sm: "px-2.5 py-0.5 text-xs font-medium rounded-full",
  md: "px-3 py-1 text-sm font-medium rounded-full",
};

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = "primary", size = "md", className, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={`
          inline-block font-semibold
          ${variantStyles[variant]} 
          ${sizeStyles[size]} 
          ${className || ""}
        `.trim()}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";
