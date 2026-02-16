import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";

interface SearchFilterProps {
  placeholder?: string;
  onSearch: (searchTerm: string) => void;
}

export function SearchFilter({ placeholder, onSearch }: SearchFilterProps) {
  const [searchValue, setSearchValue] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    onSearch(value);
  };

  return (
    <div className="relative w-full max-w-sm">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 size-4" />
      <Input
        type="text"
        placeholder={placeholder || "Search..."}
        value={searchValue}
        onChange={handleChange}
        className="pl-10 w-full"
      />
    </div>
  );
}