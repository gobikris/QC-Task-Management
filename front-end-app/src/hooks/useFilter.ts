import { useState, useMemo } from "react";

// Define the interface for items that can be filtered
export interface FilterableItem {
  title: string;
  description?: string;
  status: string;
}

// Define the filter options
export interface FilterOptions {
  searchTerm: string;
  selectedStatus: string | null;
}

// Custom hook for managing filtering logic
export function useFilter<T extends FilterableItem>(
  items: T[],
  options: FilterOptions
) {
  const { searchTerm, selectedStatus } = options;

  // Memoize the filtered items to prevent unnecessary recalculations
  const filteredItems = useMemo(() => {
    let result = [...items];

    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(item =>
        item.title.toLowerCase().includes(term) ||
        (item.description && item.description.toLowerCase().includes(term))
      );
    }

    // Apply status filter
    if (selectedStatus) {
      result = result.filter(item => item.status === selectedStatus);
    }

    return result;
  }, [items, searchTerm, selectedStatus]);

  return filteredItems;
}

// Custom hook for managing filter state
export function useFilterState(initialSearchTerm: string = "", initialStatus: string | null = null) {
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(initialStatus);

  const filterOptions = useMemo(() => ({
    searchTerm,
    selectedStatus
  }), [searchTerm, selectedStatus]);

  return {
    searchTerm,
    setSearchTerm,
    selectedStatus,
    setSelectedStatus,
    filterOptions
  };
}