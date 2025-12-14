import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';
import AnimatedHeading from './components/AnimatedHeading';
import JobDescriptionForm from './components/JobDescriptionForm';
import ResultsTable from './components/ResultsTable';
import type { GitHubUser, JobDescriptionFormData } from './types';
import { submitJobDescription } from './services/flowiseApi';

export interface AppState {
  searchResults: GitHubUser[];
  isLoading: boolean;
  error: string | null;
  showForm: boolean;
  originalJobDescription: string;
}

function App() {
  const [state, setState] = useState<AppState>({
    searchResults: [],
    isLoading: false,
    error: null,
    showForm: true,
    originalJobDescription: '',
  });

  const handleSubmit = async (data: JobDescriptionFormData) => {
    setState(prev => ({
      ...prev,
      isLoading: true,
      error: null,
      originalJobDescription: data.jobDescription,
    }));

    try {
      const result = await submitJobDescription(data.jobDescription);
      setState(prev => ({
        ...prev,
        searchResults: result,
        isLoading: false,
        showForm: false,
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'An unexpected error occurred',
        isLoading: false,
      }));
    }
  };

  const handleSearchAgain = () => {
    setState(prev => ({
      ...prev,
      showForm: true,
      error: null,
    }));
  };

  const toggleJobDescription = () => {
    setState(prev => ({
      ...prev,
      showForm: !prev.showForm,
    }));
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <AnimatedHeading />
        
        <AnimatePresence mode="wait">
          {state.showForm ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <JobDescriptionForm
                onSubmit={handleSubmit}
                isLoading={state.isLoading}
              />
              
              {state.error && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg"
                >
                  <div className="flex items-center text-red-800">
                    <AlertCircle className="w-5 h-5 mr-2" />
                    <span className="font-medium">Error:</span>
                    <span className="ml-2">{state.error}</span>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="premium-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">Search Results</h2>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={toggleJobDescription}
                      className="flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      <span className="mr-1">
                        {state.showForm ? 'Hide' : 'View'} Job Description
                      </span>
                      {state.showForm ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      onClick={handleSearchAgain}
                      className="premium-button flex items-center"
                    >
                      <Search className="w-4 h-4 mr-2" />
                      Search Again
                    </button>
                  </div>
                </div>

                <AnimatePresence>
                  {!state.showForm && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-indigo-500">
                        <h3 className="font-medium text-gray-900 mb-2">Original Job Description</h3>
                        <div className="text-sm text-gray-700 max-h-32 overflow-y-auto whitespace-pre-wrap">
                          {state.originalJobDescription.length > 300
                            ? `${state.originalJobDescription.substring(0, 300)}...`
                            : state.originalJobDescription}
                        </div>
                        {state.originalJobDescription.length > 300 && (
                          <button
                            onClick={toggleJobDescription}
                            className="text-indigo-600 hover:text-indigo-800 text-sm font-medium mt-2"
                          >
                            View Full Description
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
                  <span>Found {state.searchResults.length} potential candidates</span>
                  <span>{new Date().toLocaleDateString()}</span>
                </div>
              </div>

              <ResultsTable data={state.searchResults} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
