"use client";

import { useCallback } from "react";
import { useLocalStorageState } from "./useLocalStorageState";

export function useSavedColleges() {
  const [savedCollegeIds, setSavedCollegeIds, isReady] = useLocalStorageState<string[]>(
    "college-discovery:saved",
    []
  );

  const toggleSaved = useCallback(
    (collegeId: string) => {
      setSavedCollegeIds((current) =>
        current.includes(collegeId)
          ? current.filter((id) => id !== collegeId)
          : [...current, collegeId]
      );
    },
    [setSavedCollegeIds]
  );

  const clearSaved = useCallback(() => setSavedCollegeIds([]), [setSavedCollegeIds]);

  return { savedCollegeIds, toggleSaved, clearSaved, isReady };
}
