import React from 'react'

const WelcomeSection = () => {
    return (
        <div className="text-left"> {/* Changed mb-10 to my-12 for more vertical space */}
            <h2 className="text-5xl sm:text-6xl font-extrabold text-blue-800 dark:text-blue-300 tracking-tight sm:mb-6">
                Welcome to Taskify
            </h2>
        </div>
    );
}
export default WelcomeSection
