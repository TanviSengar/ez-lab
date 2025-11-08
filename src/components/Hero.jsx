import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="py-20 px-4 text-center bg-blue-600 text-white">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-4xl md:text-6xl font-bold mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Welcome to EZ Labs
        </motion.h2>
        <motion.p
          className="text-lg md:text-xl mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Innovating the future with cutting-edge solutions. Get in touch to
          learn more.
        </motion.p>
        <motion.button
          className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105"
          whileHover={{ scale: 1.05 }}
        >
          Learn More
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;
