import { SearchFilter } from "@/components/filters/SearchFilter";
import { StatusFilter } from "@/components/filters/StatusFilter";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface UnifiedFilterProps {
  searchTerm?: string;
  onSearchChange: (searchTerm: string) => void;
  selectedStatus?: string | null;
  onStatusChange: (status: string | null) => void;
  statusOptions: { value: string; label: string }[];
  onAddClick?: () => void;
  showAddButton?: boolean;
  addButtonText?: string;
}

export function UnifiedFilter({
  searchTerm, // eslint-disable-line @typescript-eslint/no-unused-vars
  onSearchChange,
  selectedStatus,
  onStatusChange,
  statusOptions,
  onAddClick,
  showAddButton = false,
  addButtonText = "Add"
}: UnifiedFilterProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <SearchFilter 
        placeholder="Search tasks..." 
        onSearch={onSearchChange} 
      />
      <StatusFilter 
        selectedStatus={selectedStatus}
        onStatusChange={onStatusChange}
        statusOptions={statusOptions}
      />
      {showAddButton && onAddClick && (
        <Button onClick={onAddClick}>
          <Plus className="size-4 mr-2" />
          {addButtonText}
        </Button>
      )}
    </div>
  );
}