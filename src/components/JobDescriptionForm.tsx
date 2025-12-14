import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ClipLoader } from 'react-spinners';
import type { JobDescriptionFormData } from '../types';

const schema = z.object({
  jobDescription: z.string()
    .min(50, 'Job description must be at least 50 characters long')
    .max(5000, 'Job description must not exceed 5000 characters')
});

interface JobDescriptionFormProps {
  onSubmit: (data: JobDescriptionFormData) => void;
  isLoading: boolean;
}

const JobDescriptionForm = ({ onSubmit, isLoading }: JobDescriptionFormProps) => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<JobDescriptionFormData>({
    resolver: zodResolver(schema)
  });

  const jobDescriptionValue = watch('jobDescription');
  const isFormValid = jobDescriptionValue && jobDescriptionValue.trim().length >= 50;

  const handleFormSubmit = (data: JobDescriptionFormData) => {
    onSubmit(data);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-4xl mx-auto"
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        <div className="relative">
          <motion.textarea
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            {...register('jobDescription')}
            placeholder="Paste your job description here..."
            className="w-full h-64 p-6 text-lg premium-card resize-none focus:outline-none focus:ring-4 focus:ring-indigo-200 focus:border-transparent transition-all duration-200 placeholder:text-slate-400"
            disabled={isLoading}
          />
          
          {errors.jobDescription && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-500 text-sm mt-2 font-medium"
            >
              {errors.jobDescription.message}
            </motion.p>
          )}
          
          <div className="absolute bottom-4 right-4 text-sm text-slate-500">
            {jobDescriptionValue ? jobDescriptionValue.length : 0} / 5000
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3, duration: 0.6 }}
          className="flex justify-center"
        >
          <button
            type="submit"
            disabled={!isFormValid || isLoading}
            className="premium-button min-w-[200px] flex items-center justify-center gap-3"
          >
            {isLoading ? (
              <>
                <ClipLoader color="white" size={18} />
                <span>Analyzing...</span>
              </>
            ) : (
              <span>Find Candidates</span>
            )}
          </button>
        </motion.div>
      </form>
    </motion.div>
  );
};

export default JobDescriptionForm;
