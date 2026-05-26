/**
 * Core domain types for the College Discovery Platform
 */

export interface Course {
  id: string;
  name: string;
  duration: string; // e.g., "4 years"
  fees: number;
  seats: number;
}

export interface Placement {
  averagePackage: number;
  highestPackage: number;
  topRecruiters: string[];
  placementRate: number; // 0-100
}

export interface Review {
  id: string;
  author: string;
  rating: number; // 1-5
  title: string;
  body: string;
  date: string; // ISO date
}

export interface College {
  id: string;
  slug: string;
  name: string;
  location: string;
  fees: number;
  rating: number; // 1-5
  coverImage: string;
  overview: string;
  courses: Course[];
  placements: Placement;
  reviews: Review[];
  tags: string[];
  examAccepted: string[]; // e.g., ["JEE", "NEET"]
  ownership: "government" | "private";
}

export interface SavedItem {
  collegeId: string;
  savedAt: string; // ISO date
}

export interface User {
  id: string;
  email: string;
  name: string;
  savedColleges: string[]; // college IDs
  createdAt: string;
}

/**
 * Search and filter types
 */

export interface SearchFilters {
  search?: string;
  location?: string[];
  minFees?: number;
  maxFees?: number;
  minRating?: number;
  maxRating?: number;
  exam?: string[];
  ownership?: "government" | "private";
  placementRange?: {
    min: number;
    max: number;
  };
}

export interface SearchParams {
  filters: SearchFilters;
  sort?: "rating" | "fees" | "name";
  sortOrder?: "asc" | "desc";
  page?: number;
  limit?: number;
}

/**
 * API Response types
 */

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

/**
 * Comparison types
 */

export interface ComparisonItem {
  collegeId: string;
  college: College;
}

export interface SavedComparison {
  id: string;
  name: string;
  colleges: ComparisonItem[];
  createdAt: string;
}

/**
 * UI State types
 */

export interface FilterDrawerState {
  isOpen: boolean;
}

export interface CompareState {
  selectedColleges: string[]; // college IDs
  maxCompare: number; // limit to 2-3
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
}

export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}
