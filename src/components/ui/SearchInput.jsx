import { Search } from "lucide-react";
import { Input } from "./Input";

export function SearchInput({ value, onChange, placeholder }) {
  return (
    <div className="relative w-full lg:max-w-xs">
      <Search
        className="absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
      <Input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-11 ps-11"
      />
    </div>
  );
}
