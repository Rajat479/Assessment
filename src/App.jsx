
import React from 'react';
import SearchBar from './components/SearchBar';
import JobList from './components/JobList';
import SavedJobs from './components/SavedJobs';

const App = () => {
  return (
    <div className="container">
      <h1>React Job Board</h1>
      <SearchBar />
      <div className="main-content">
        <JobList />
        <SavedJobs />
      </div>
    </div>
  );
};


export default App
