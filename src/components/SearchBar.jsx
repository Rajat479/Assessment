import React, { useState, useEffect } from 'react';
import { useJobContext } from '../context/JobContext';

const SearchBar = () => {
  const { dispatch } = useJobContext();
  const [input, setInput] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch({ type: 'SET_QUERY', payload: input });
    }, 300);

    return () => clearTimeout(timer);
  }, [input, dispatch]);

  return (
    <input
      className="search-bar"
      type="text"
      placeholder="Search by job title or company..."
      value={input}
      onChange={(e) => setInput(e.target.value)}
    />
  );
};

export default SearchBar;