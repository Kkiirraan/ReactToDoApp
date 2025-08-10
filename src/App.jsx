import React, {useEffect, useState} from 'react'
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import WelcomeSection from "./components/WelcomeSection.jsx";
import Fab from "./components/Fab.jsx";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    // Apply or remove the 'dark' class to the `html` element
    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);
    // Function to toggle dark mode
    const toggleDarkMode = () => {
        setIsDarkMode(prevMode => !prevMode);
    };

    return (
        <div className="dark:bg-gray-800 dark:text-white min-h-screen">
            <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}/>
            <div className="mx-auto max-w-6xl my-12 sm:my-16 w-full">
                <WelcomeSection/>
                App
                <Fab/>
            </div>
            <ToastContainer position="bottom-left" />
        </div>
    )
}
export default App
