**React Take-Home Assignment**  
**Job Platform Company – Candidate Assessment**

**Conceptual Questions**

**a. What are React hooks, and how do they improve component logic compared to class-based components?**  
React hooks let you use state and side effects in functional components, which wasn’t possible before they were introduced. Compared to class components, hooks make code cleaner and easier to follow, since you don’t have to deal with this or lifecycle methods scattered across the component. I also find it easier to split logic into reusable pieces using custom hooks, rather than trying to fit everything into class methods.

**b. Explain how you would optimize rendering performance in a React app with a long list (e.g., hundreds of job postings).**  
To improve performance with a large list like job postings, I’d implement pagination to load and display only a subset of items at a time, reducing the number of DOM elements on screen. I'd also use React.memo to prevent unnecessary re-renders of list items, and wrap event handlers or computed values with useCallback and useMemo where needed. If some components in the list are heavy or not needed right away, I’d use lazy loading to defer their loading until necessary. This combination helps keep the app responsive and reduces memory usage.

**c. Describe your preferred approach to managing form state and validation in React.**  
I usually manage form state using useState or useReducer, especially when the form is a bit more complex. For global or shared state, I’ll use the Context API to avoid prop drilling. I prefer to handle validation manually or with small helper functions instead of using full libraries, since it gives me more control and keeps things lightweight unless the form is very complex.

**Debugging Exercise**

**a. What is wrong or could be improved?**  
First, the list items are missing a key prop, which is important in React to help it track items efficiently during re-renders. Second, although there's a search input, the code doesn’t actually filter the job list based on that input — so the search field has no effect. Also, adding a placeholder to the input could improve the user experience a bit.

**b. Provide your improved code and explain your changes**.

import React, { useState } from 'react';

function JobList({ jobs }) {  
  const \[search, setSearch\] \= useState('');

  const filteredJobs \= jobs.filter(job \=\>  
    job.title.toLowerCase().includes(search.toLowerCase()) ||  
    job.company.toLowerCase().includes(search.toLowerCase())  
  );

  return (  
    \<div\>  
      \<input  
        value={search}  
        onChange={e \=\> setSearch(e.target.value)}  
        placeholder="Search jobs..."  
      /\>  
      \<ul\>  
        {filteredJobs.map(job \=\> (  
          \<li key={job.id}\>  
            {job.title} at {job.company}  
          \</li\>  
        ))}  
      \</ul\>  
    \</div\>  
  );  
}

**Explanation of changes:**

1. I added filtering logic so the job list updates based on what the user types in the search box. It checks both the job title and company name.  
2. I added a key to each list item using job.id, which React needs to keep track of list items properly.  
3. I also added a placeholder to the input to make it clearer that it’s for searching.

**Performance Scenario**

**a. Two techniques to improve performance of a job list with 500+ items:**  
One way is to implement pagination or infinite scroll so that only a small portion of the list is rendered at a time, reducing the load on the DOM. Another technique is to lazy-load heavy components or assets within each job item so they’re only loaded when needed, improving initial load time.

**b. How to avoid unnecessary re-renders in a job card component:**  
Wrap the JobCard component in React.memo so it only re-renders when its props actually change. Also, use useCallback or useMemo when passing functions or derived data as props to prevent passing new references on every render.

