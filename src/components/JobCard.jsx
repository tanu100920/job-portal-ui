import React from "react";
import { FaMapMarkerAlt, FaBriefcase, FaClock } from "react-icons/fa";

const JobCard = ({ job }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition">
      <div className="mb-4">
        <h3 className="text-xl font-bold">{job.title}</h3>
        <p className="text-gray-600 dark:text-gray-300">{job.company}</p>
      </div>
      <div className="flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-300">
        <div className="flex items-center gap-2">
          <FaMapMarkerAlt className="text-indigo-600" />
          <span>{job.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <FaBriefcase className="text-indigo-600" />
          <span>{job.type}</span>
        </div>
        <div className="flex items-center gap-2">
          <FaClock className="text-indigo-600" />
          <span>Posted {job.posted}</span>
        </div>
      </div>
      <div className="mt-4">
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded text-sm">
          Apply Now
        </button>
      </div>
    </div>
  );
};

export default JobCard;
