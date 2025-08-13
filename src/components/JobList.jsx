import React from 'react';
import { useJobContext } from '../context/JobContext';
import JobCard from './JobCard';

const JobList = () => {
  const { state } = useJobContext();
  const { jobs, searchQuery, loading, error } = state;

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <p>Loading jobs...</p>;
  if (error) return <p>Error fetching jobs: {error}</p>;

  return (
    <div className="job-list">
      <h2>Available Jobs</h2>
      {filteredJobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
};

export default JobList;