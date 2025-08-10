import React from 'react'

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer id="footer" className="w-full bg-white dark:bg-gray-800 shadow-inner p-6 mt-8 transition-colors duration-300 ease-in-out">
            <div className="max-w-6xl mx-auto flex flex-col items-center justify-between sm:flex-row space-y-4 sm:space-y-0 sm:space-x-8">
                <div className="text-gray-600 dark:text-gray-400 text-sm sm:text-base text-center sm:text-left">
                    &copy; {currentYear} Taskify! All rights reserved.
                </div>
                <div className="flex items-center space-x-6 sm:space-x-8 text-sm sm:text-base">
                    <a
                        href="#"
                        className="text-blue-600 dark:text-blue-400 hover:underline hover:text-blue-800 dark:hover:text-blue-300 transition-colors duration-200"
                        onClick={(e) => { e.preventDefault(); alert('Privacy Policy would go here!'); }}
                    >
                        Privacy Policy
                    </a>
                    <a
                        href="#" // Placeholder link
                        className="text-blue-600 dark:text-blue-400 hover:underline hover:text-blue-800 dark:hover:text-blue-300 transition-colors duration-200"
                        onClick={(e) => { e.preventDefault(); alert('Terms of Service would go here!'); }}
                    >
                        Terms of Service
                    </a>
                    <a
                        href="#" // Placeholder link
                        className="text-blue-600 dark:text-blue-400 hover:underline hover:text-blue-800 dark:hover:text-blue-300 transition-colors duration-200"
                        onClick={(e) => { e.preventDefault(); alert('Contact Us form/info would go here!'); }}
                    >
                        Contact
                    </a>
                </div>
            </div>
        </footer>
    );
}
export default Footer;
