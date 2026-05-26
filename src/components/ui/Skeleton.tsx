import React from "react";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "circle" | "rectangular";
  width?: string;
  height?: string;
  count?: number;
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  (
    {
      variant = "rectangular",
      width = "100%",
      height = "1rem",
      count = 1,
      className,
      ...props
    },
    ref
  ) => {
    const variantStyles = {
      text: "rounded",
      circle: "rounded-full",
      rectangular: "rounded-lg",
    };

    const skeletons = Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        ref={i === 0 ? ref : null}
        style={{ width, height }}
        className={`
          bg-gray-200 animate-pulse
          ${variantStyles[variant]}
          ${i > 0 ? "mt-2" : ""}
          ${className || ""}
        `.trim()}
        {...(i === 0 ? props : {})}
      />
    ));

    return count === 1 ? skeletons[0] : <div>{skeletons}</div>;
  }
);

Skeleton.displayName = "Skeleton";
