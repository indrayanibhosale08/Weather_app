import React from 'react';
import { FaSearch } from 'react-icons/fa'; // Import the search icon

const SearchBar = ({ city, setCity, handleSearch }) => {
  return (
    <form
      onSubmit={handleSearch}
      className="flex items-center w-full max-w-lg mx-auto my-10"
    >
      {/* 
        Using a relative container allows us to position the search icon 
        absolutely within the input field for a cleaner look.
      */}
      <div className="relative w-full">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
          <FaSearch size={20} />
        </span>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter a city name..."
          className="
            w-full py-3 pl-12 pr-4 text-lg text-gray-800 
            bg-white/70 backdrop-blur-sm border-2 border-transparent 
            rounded-full shadow-lg transition-all duration-300 
            focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white
          "
        />
      </div>

      <button
        type="submit"
        className="
          ml-3 px-6 py-3 text-white font-semibold 
          bg-gradient-to-r from-purple-500 to-indigo-600 
          rounded-full shadow-lg transition-all duration-300 
          transform hover:scale-105 hover:shadow-xl 
          focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500
        "
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;