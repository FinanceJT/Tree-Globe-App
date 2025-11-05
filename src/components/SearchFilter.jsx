import React, { useState } from 'react';
import './SearchFilter.css';

const SearchFilter = ({ onSearch, onFilterChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContinent, setSelectedContinent] = useState('All');

  const continents = ['All', 'North America', 'South America', 'Europe', 'Africa', 'Asia', 'Australia'];

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const handleContinentChange = (e) => {
    const value = e.target.value;
    setSelectedContinent(value);
    onFilterChange(value);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedContinent('All');
    onSearch('');
    onFilterChange('All');
  };

  return (
    <div className="search-filter">
      <div className="search-filter-header">
        <h1>Tree Globe</h1>
        <p className="subtitle">Explore Native Tree Species Around the World</p>
      </div>

      <div className="filter-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by tree name or scientific name..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="continent-filter">Filter by Continent:</label>
          <select
            id="continent-filter"
            value={selectedContinent}
            onChange={handleContinentChange}
            className="continent-select"
          >
            {continents.map((continent) => (
              <option key={continent} value={continent}>
                {continent}
              </option>
            ))}
          </select>
        </div>

        {(searchTerm || selectedContinent !== 'All') && (
          <button onClick={clearFilters} className="clear-button">
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchFilter;
