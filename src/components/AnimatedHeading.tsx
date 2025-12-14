import { motion } from 'framer-motion';

const AnimatedHeading = () => {
  const text = "JD Searcher";
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      }
    }
  };
  
  const letterVariants = {
    hidden: { 
      y: 20,
      opacity: 0,
      rotateX: -90
    },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 200
      }
    }
  };

  return (
    <motion.div
      className="text-center mb-16"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <motion.h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
        {text.split('').map((letter, index) => (
          <motion.span
            key={index}
            className="inline-block"
            variants={letterVariants}
            style={{ 
              transformOrigin: '50% 50%',
              transformStyle: 'preserve-3d' 
            }}
          >
            {letter === ' ' ? '\u00A0' : letter}
          </motion.span>
        ))}
      </motion.h1>
      
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: '200px' }}
        transition={{ delay: 1.5, duration: 0.8, ease: "easeInOut" }}
        className="h-1 premium-gradient mx-auto rounded-full"
      />
      
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="text-slate-600 text-lg font-medium mt-6"
      >
        Discover top GitHub talent for your job requirements
      </motion.p>
    </motion.div>
  );
};

export default AnimatedHeading;
