import React from 'react'
import { Sun, Moon, Search, User, Bell } from 'lucide-react'; // Added Bell icon

const Navbar = ({ searchTerm, onSearchChange, isDarkMode, toggleDarkMode, onProfileClick, onNotificationsClick }) => {
    return (
        <nav className="bg-white dark:bg-gray-800 p-4 sticky top-0 z-50 transition-colors duration-300 ease-in-out">
              <div className="mx-auto flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0 sm:space-x-4">
                  <div className="flex items-center space-x-3 flex-none min-w-0">
                    <img
                        src="/Google%20Tasks.svg"
                        alt="Task Manager Logo"
                        className="h-10 w-10 sm:h-12 sm:w-12 transition-transform transform hover:scale-110"
                    />
                    <span className="text-2xl sm:text-3xl font-extrabold text-blue-700 dark:text-blue-300 tracking-tight whitespace-nowrap">Taskify!</span>
                </div>
                <div className="flex-grow max-w-lg mx-auto w-full sm:w-auto px-4 min-w-0">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="🔍 Search tasks..."
                            value={searchTerm}
                            onChange={onSearchChange}
                            className="w-full p-2 pl-10 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm
                         focus:ring-2 focus:ring-blue-400 focus:border-transparent focus:outline-none
                         bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100
                         transition duration-200 ease-in-out"
                        />
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-300" size={20} />
                    </div>
                </div>
                <div className="flex flex-none gap-10 min-w-0 mr-5">
                    <button
                        onClick={toggleDarkMode}
                        className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200
                       hover:bg-gray-300 dark:hover:bg-gray-600
                       focus:outline-none focus:ring-2 focus:ring-blue-400
                       transition-colors duration-300 ease-in-out flex items-center justify-center"
                        title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                    >
                        {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
                    </button>
                    <button
                        onClick={onNotificationsClick}
                        className="relative p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200
                       hover:bg-gray-300 dark:hover:bg-gray-600
                       focus:outline-none focus:ring-2 focus:ring-blue-400
                       transition-colors duration-300 ease-in-out flex items-center justify-center"
                        title="Notifications"
                    >
                        <Bell size={24} />
                    </button>
                    <button
                        onClick={onProfileClick}
                        className="p-2 rounded-full bg-blue-500 dark:bg-blue-600 text-white
                       hover:bg-blue-600 dark:hover:bg-blue-700
                       focus:outline-none focus:ring-2 focus:ring-blue-400
                       transition-colors duration-300 ease-in-out flex items-center justify-center"
                        title="User Profile"
                    >
                        <User size={24} />
                    </button>
                </div>
            </div>
        </nav>
    );
}
export default Navbar
