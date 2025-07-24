import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import FeaturedJobs from "./components/FeaturedJobs";
import HowItWorks from "./components/HowItWorks";
import CompanyLogos from "./components/CompanyLogos";
import Footer from "./components/Footer";
import DarkModeToggle from "./components/DarkModeToggle";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div
      className="font-sans min-h-screen flex flex-col bg-[url('/bg.jpeg')] bg-cover bg-center bg-no-repeat"
    >
      <div className="bg-white/80 dark:bg-gray-900/80 min-h-screen">
        <Header />
        <main className="flex-grow">
          <Hero />
          <FeaturedJobs />
          <HowItWorks />
          <CompanyLogos />
        </main>
        <Footer />
        <DarkModeToggle toggle={() => setDarkMode(!darkMode)} darkMode={darkMode} />
      </div>
    </div>
  );
}

export default App;



