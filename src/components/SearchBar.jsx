export default function SearchBar({ setSearch }) {
  return (
    <div className="mb-5">
      <div className="relative">
        {/* Search Icon */}
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-sky-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35m1.85-5.4a7.25 7.25 0 11-14.5 0 7.25 7.25 0 0114.5 0z"
          />
        </svg>

        <input
          type="text"
          placeholder="Search by job title or status..."
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-full rounded-xl border border-sky-200 bg-white
            py-3 pl-10 pr-4 text-sm text-gray-700
            shadow-sm
            focus:outline-none focus:ring-2 focus:ring-sky-400
            focus:border-sky-400
            transition
          "
        />
      </div>
    </div>
  );
}
