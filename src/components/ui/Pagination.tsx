import React from "react";
import { Button } from "./Button";

export interface PaginationProps extends React.HTMLAttributes<HTMLDivElement> {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  maxVisible?: number;
}

export const Pagination = React.forwardRef<HTMLDivElement, PaginationProps>(
  (
    { currentPage, totalPages, onPageChange, maxVisible = 5, className, ...props },
    ref
  ) => {
    const getPageNumbers = () => {
      const pages: (number | string)[] = [];

      if (totalPages <= maxVisible) {
        for (let i = 1; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        const leftSide = Math.floor((maxVisible - 1) / 2);
        const rightSide = maxVisible - leftSide - 1;

        if (currentPage - leftSide <= 1) {
          for (let i = 1; i <= maxVisible; i++) {
            pages.push(i);
          }
          pages.push("...");
        } else if (currentPage + rightSide >= totalPages) {
          pages.push("...");
          for (let i = totalPages - maxVisible + 1; i <= totalPages; i++) {
            pages.push(i);
          }
        } else {
          pages.push("...");
          for (let i = currentPage - leftSide; i <= currentPage + rightSide; i++) {
            pages.push(i);
          }
          pages.push("...");
        }
      }

      return pages;
    };

    const pageNumbers = getPageNumbers();

    return (
      <div
        ref={ref}
        className={`flex items-center justify-center gap-2 flex-wrap ${className || ""}`.trim()}
        {...props}
      >
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </Button>

        {pageNumbers.map((page, index) => (
          <React.Fragment key={index}>
            {page === "..." ? (
              <span className="px-2 py-1 text-gray-500">...</span>
            ) : (
              <button
                onClick={() => onPageChange(page as number)}
                className={`
                  px-3 py-1.5 text-sm font-medium rounded
                  ${
                    currentPage === page
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }
                `.trim()}
              >
                {page}
              </button>
            )}
          </React.Fragment>
        ))}

        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </Button>
      </div>
    );
  }
);

Pagination.displayName = "Pagination";
