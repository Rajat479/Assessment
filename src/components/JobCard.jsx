import React from 'react';
import { useJobContext } from '../context/JobContext';

const JobCard = ({ job }) => {
  const { state, dispatch } = useJobContext();

  const isSaved = state.savedJobs.some((saved) => saved.id === job.id);

  const handleSave = () => {
    if (!isSaved) {
      dispatch({ type: 'SAVE_JOB', payload: job });
    }
  };

  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <button disabled={isSaved} onClick={handleSave}>
        {isSaved ? 'Saved' : 'Save Job'}
      </button>
    </div>
  );
};

export default  JobCard;