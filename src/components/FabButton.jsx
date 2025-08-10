import React from "react";
import { Plus } from "lucide-react";

const FabButton = ({ onClick, style }) => {
    return (
        <button
            onClick={onClick}
            style={{ bottom: `${style}px`, right: "50px" }}
            className="fixed z-40 p-4 md:p-5 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-xl transition-transform duration-300 ease-in-out transform hover:scale-110 active:scale-95"
            title="Add New Task"
        >
            <Plus size={24} />
        </button>
    );
};

export default FabButton;
