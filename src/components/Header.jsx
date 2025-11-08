import { motion } from "framer-motion";

const Header = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <motion.h1
            className="text-2xl font-bold text-blue-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            EZ Labs
          </motion.h1>
          <nav className="hidden md:flex space-x-6">
            <a
              href="#home"
              className="text-gray-700 hover:text-blue-600 transition"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-gray-700 hover:text-blue-600 transition"
            >
              About
            </a>
            <a
              href="#contact"
              className="text-gray-700 hover:text-blue-600 transition"
            >
              Contact
            </a>
          </nav>
          <button className="md:hidden text-gray-700">☰</button>{" "}
          {/* Mobile menu toggle */}
        </div>
      </div>
    </header>
  );
};

export default Header;
