import { createContext, useReducer, useContext, useEffect } from 'react';
import axios from 'axios';

const JobContext = createContext();

const initialState = {
  jobs: [],
  loading: true,
  error: null,
  savedJobs: [],
  searchQuery: '',
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_JOBS':
      return { ...state, jobs: action.payload, loading: false };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_QUERY':
      return { ...state, searchQuery: action.payload };
    case 'SAVE_JOB':
      return {
        ...state,
        savedJobs: [...state.savedJobs, action.payload],
      };
    default:
      return state;
  }
}

export const JobProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const fetchJobs = async () => {
        try {
        const res = await axios.get('https://jsonplaceholder.typicode.com/users');
        const mockJobs = res.data.map((user) => ({
            id: user.id,
            title: user.name,
            company: user.company.name,
            location: user.address.city,
        }));
        dispatch({ type: 'SET_JOBS', payload: mockJobs });
        } catch (err) {
        dispatch({ type: 'SET_ERROR', payload: err.message });
        }
    };

    fetchJobs();
    }, []);

  return (
    <JobContext.Provider value={{ state, dispatch }}>
      {children}
    </JobContext.Provider>
  );
};

export const useJobContext = () => useContext(JobContext);