import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

interface StatusFilterProps {
  selectedStatus: string | null;
  onStatusChange: (status: string | null) => void;
  statusOptions: { value: string; label: string }[];
}

export function StatusFilter({ 
  selectedStatus, 
  onStatusChange, 
  statusOptions 
}: StatusFilterProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="w-full sm:w-auto">
          {selectedStatus ? (
            <>
              {statusOptions.find(option => option.value === selectedStatus)?.label || selectedStatus}
            </>
          ) : (
            <>
              All Statuses
            </>
          )}
          <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-full sm:w-auto">
        <DropdownMenuItem onClick={() => onStatusChange(null)}>
          All Statuses
        </DropdownMenuItem>
        {statusOptions.map((option) => (
          <DropdownMenuItem 
            key={option.value} 
            onClick={() => onStatusChange(option.value)}
          >
            {option.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}