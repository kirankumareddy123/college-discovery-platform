"use client";

import { useCallback } from "react";
import { useLocalStorageState } from "./useLocalStorageState";

const MAX_COMPARE = 3;

export function useCompareColleges(initialIds: string[] = []) {
  const [compareIds, setCompareIds] = useLocalStorageState<string[]>(
    "college-discovery:compare",
    initialIds.slice(0, MAX_COMPARE)
  );

  const toggleCompare = useCallback(
    (collegeId: string) => {
      setCompareIds((current) => {
        if (current.includes(collegeId)) {
          return current.filter((id) => id !== collegeId);
        }

        if (current.length >= MAX_COMPARE) {
          return current;
        }

        return [...current, collegeId];
      });
    },
    [setCompareIds]
  );

  const removeCompare = useCallback(
    (collegeId: string) => {
      setCompareIds((current) => current.filter((id) => id !== collegeId));
    },
    [setCompareIds]
  );

  const clearCompare = useCallback(() => setCompareIds([]), [setCompareIds]);

  return {
    compareIds,
    setCompareIds,
    toggleCompare,
    removeCompare,
    clearCompare,
    maxCompare: MAX_COMPARE,
  };
}
