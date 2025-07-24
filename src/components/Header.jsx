import React from "react";

const Header = () => {
return (
    <header className="flex items-center justify-between px-6 py-4 shadow-md bg-white dark:bg-gray-800">
    <div className="text-xl font-bold text-indigo-600">JobPortal</div>
    <nav className="hidden md:flex space-x-6 text-gray-700 dark:text-gray-200">
        <a href="#" className="hover:text-indigo-600">Find Jobs</a>
        <a href="#" className="hover:text-indigo-600">For Companies</a>
    </nav>
    <div className="flex items-center space-x-4">
        <button className="text-sm text-gray-700 dark:text-gray-200 hover:underline">Log in</button>
        <button className="text-sm text-white bg-indigo-600 px-3 py-1 rounded hover:bg-indigo-700">Sign up</button>
        <button className="hidden md:inline-block text-sm font-semibold px-4 py-1 border border-indigo-600 text-indigo-600 rounded hover:bg-indigo-600 hover:text-white">Post a Job</button>
    </div>
    </header>
);
};

export default Header;
