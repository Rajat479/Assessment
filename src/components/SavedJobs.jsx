import React from 'react';
import { useJobContext } from '../context/JobContext';

const SavedJobs = () => {
  const { state } = useJobContext();
  const { savedJobs } = state;

  return (
    <div className="saved-jobs">
      <h2>Saved Jobs</h2>
      {savedJobs.length === 0 ? (
        <p>No saved jobs.</p>
      ) : (
        savedJobs.map((job) => (
          <div key={job.id} className="job-card saved">
            <h3>{job.title}</h3>
            <p><strong>Company:</strong> {job.company}</p>
            <p><strong>Location:</strong> {job.location}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default SavedJobs;