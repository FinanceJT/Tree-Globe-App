import React, { useState, useMemo } from 'react';
import TreeGlobe from './components/TreeGlobe';
import TreeInfo from './components/TreeInfo';
import SearchFilter from './components/SearchFilter';
import { treeSpecies } from './data/treeData';
import './App.css';

function App() {
  const [selectedTree, setSelectedTree] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContinent, setSelectedContinent] = useState('All');

  // Filter trees based on search and continent filter
  const filteredTrees = useMemo(() => {
    return treeSpecies.filter(tree => {
      const matchesSearch = searchTerm === '' ||
        tree.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tree.scientificName.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesContinent = selectedContinent === 'All' ||
        tree.continent === selectedContinent;

      return matchesSearch && matchesContinent;
    });
  }, [searchTerm, selectedContinent]);

  const handleTreeClick = (tree) => {
    setSelectedTree(tree);
  };

  const handleCloseInfo = () => {
    setSelectedTree(null);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleFilterChange = (continent) => {
    setSelectedContinent(continent);
  };

  return (
    <div className="app">
      <SearchFilter
        onSearch={handleSearch}
        onFilterChange={handleFilterChange}
      />
      <TreeGlobe
        trees={filteredTrees}
        onTreeClick={handleTreeClick}
      />
      {selectedTree && (
        <TreeInfo
          tree={selectedTree}
          onClose={handleCloseInfo}
        />
      )}
    </div>
  );
}

export default App;
