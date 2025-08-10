import React, { useState, useEffect } from "react";
import FabButton from "./FabButton.jsx";
import PopupCard from "./PopupCard.jsx";

const Fab = ({ onAddTask }) => {
    const [fabStyle, setFabStyle] = useState(24);
    const [showPopup, setShowPopup] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const footer = document.getElementById("footer");
            if (!footer) return;

            const footerRect = footer.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const overlapHeight = Math.max(windowHeight - footerRect.top + 50, 24);

            setFabStyle(overlapHeight);
        };

        handleScroll(); // Initialize on load
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <FabButton onClick={() => setShowPopup(true)} style={fabStyle} />
            {showPopup && (
                <PopupCard
                    onClose={() => setShowPopup(false)}
                    onSubmit={onAddTask}
                />
            )}
        </>
    );
};

export default Fab;
