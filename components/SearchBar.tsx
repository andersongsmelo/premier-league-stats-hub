interface SearchBarProps {
  searchQuery: string;
  sortBy: "position" | "points";
  resultCount: number;
  onSearchChange: (value: string) => void;
  onSortChange: (sort: "position" | "points") => void;
  onReset: () => void;
}

// Controlled search input component receiving state and handlers via props
export default function SearchBar({
  searchQuery,
  sortBy,
  resultCount,
  onSearchChange,
  onSortChange,
  onReset,
}: SearchBarProps) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 mb-6">
      {/* Top row: label on left, result counter on right */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-3">
        <label
          htmlFor="club-search"
          className="block text-sm font-semibold text-slate-700"
        >
          Filter Clubs by Name
        </label>
        <span className="text-xs font-medium text-slate-500">
          Showing {resultCount} {resultCount === 1 ? "club" : "clubs"}
        </span>
      </div>

      {/* Bottom row: search input, sort buttons, and reset button */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          id="club-search"
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Type a club name (e.g., Arsenal, Liverpool)..."
          className="grow px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
        />

        {/* Conditional styling highlights the active sort mode */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onSortChange("position")}
            className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              sortBy === "position"
                ? "bg-purple-700 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Sort: Pos
          </button>
          <button
            type="button"
            onClick={() => onSortChange("points")}
            className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              sortBy === "points"
                ? "bg-purple-700 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Sort: Pts
          </button>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-medium rounded-md transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
