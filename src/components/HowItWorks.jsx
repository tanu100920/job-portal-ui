import React from "react";
import { FaUserPlus, FaFileUpload, FaSearch, FaPaperPlane } from "react-icons/fa";

const steps = [
  {
    icon: <FaUserPlus className="text-indigo-600 text-3xl mb-3" />,
    title: "Create Account",
    description: "Sign up and set up your profile to get started."
  },
  {
    icon: <FaFileUpload className="text-indigo-600 text-3xl mb-3" />,
    title: "Upload Resume",
    description: "Upload your resume/CV so companies can reach out to you."
  },
  {
    icon: <FaSearch className="text-indigo-600 text-3xl mb-3" />,
    title: "Find Suitable Job",
    description: "Search for jobs that match your skills and interests."
  },
  {
    icon: <FaPaperPlane className="text-indigo-600 text-3xl mb-3" />,
    title: "Apply for Job",
    description: "Apply quickly and track your job applications in one place."
  }
];

const HowItWorks = () => {
  return (
    <section className="py-16 bg-white dark:bg-gray-900 text-center px-6">
      <h2 className="text-2xl md:text-4xl font-bold mb-12">How It Works</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 max-w-6xl mx-auto">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center bg-gray-50 dark:bg-gray-800 p-6 rounded shadow-sm hover:shadow-md transition">
            {step.icon}
            <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
