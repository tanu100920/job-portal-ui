import { Moon, Sun } from "lucide-react";

const DarkModeToggle = ({ toggle, darkMode }) => {
  return (
    <button
      onClick={toggle}
      className="fixed bottom-5 right-5 bg-indigo-600 dark:bg-yellow-400 text-white dark:text-gray-900 p-3 rounded-full shadow-md hover:scale-105 transition-transform duration-200"
      aria-label="Toggle Dark Mode"
    >
      {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  );
};

export default DarkModeToggle;
