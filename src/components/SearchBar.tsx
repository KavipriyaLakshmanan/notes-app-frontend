// src/components/SearchBar.tsx
import React, { useState } from 'react';

// Material-UI Icons
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import type { SearchMode } from '../types';

interface SearchBarProps {
  onSearch: (query: string, mode: SearchMode) => void;
  onClear: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, onClear }) => {
  const [query, setQuery] = useState('');
  const [searchMode, setSearchMode] = useState<SearchMode>('keyword');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query, searchMode);
    }
  };

  const handleClear = () => {
    setQuery('');
    onClear();
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-group">
          <div className="search-field">
            <SearchIcon className="search-icon" />
            <input
              type="text"
              placeholder="Search notes..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="search-input"
            />
          </div>
          
          <select 
            value={searchMode} 
            onChange={(e) => setSearchMode(e.target.value as SearchMode)}
            className="search-mode-select"
          >
            <option value="keyword">Keyword Search</option>
            <option value="semantic">AI Semantic Search</option>
          </select>
          
          <button type="submit" className="search-button">
            <SearchIcon className="button-icon" />
            Search
          </button>
          
          {query && (
            <button type="button" onClick={handleClear} className="clear-button">
              <ClearIcon className="button-icon" />
              Clear
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default SearchBar;