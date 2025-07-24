import React from "react";

const Hero = () => {
  return (
    <section className="bg-gray-50 dark:bg-gray-800 py-12 px-6 text-center">
      <h1 className="text-3xl md:text-5xl font-bold mb-6">Find your dream job</h1>

      <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-4 max-w-5xl mx-auto">
        <input
          type="text"
          placeholder="Job title or keyword"
          className="w-full md:w-1/4 px-4 py-2 rounded border dark:bg-gray-700 dark:border-gray-600"
        />
        <input
          type="text"
          placeholder="Location"
          className="w-full md:w-1/4 px-4 py-2 rounded border dark:bg-gray-700 dark:border-gray-600"
        />
        <input
          type="text"
          placeholder="Company"
          className="w-full md:w-1/4 px-4 py-2 rounded border dark:bg-gray-700 dark:border-gray-600"
        />
        <button className="w-full md:w-auto px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
          Search
        </button>
      </div>

      <div className="text-sm text-gray-600 dark:text-gray-300">
        Suggested:{" "}
        <span className="mx-1 text-indigo-600 cursor-pointer hover:underline">Designer</span>
        <span className="mx-1 text-indigo-600 cursor-pointer hover:underline">Developer</span>
        <span className="mx-1 text-indigo-600 cursor-pointer hover:underline">Tester</span>
      </div>
    </section>
);
};

export default Hero;
