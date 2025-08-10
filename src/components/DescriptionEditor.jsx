import React, { useEffect, useRef } from "react";
import "quill/dist/quill.snow.css";
import Quill from "quill";

const DescriptionEditor = ({ onChange }) => {
    const editorRef = useRef(null);
    const quillRef = useRef(null); // Use ref to persist Quill instance

    useEffect(() => {
        if (!quillRef.current) {
            // Initialize Quill only if it hasn't been initialized yet
            const editor = new Quill(editorRef.current, {
                theme: "snow",
                modules: {
                    toolbar: [
                        ["bold", "italic", "underline", "strike"], // Text styling
                        [{ header: [1, 2, 3, false] }], // Headers
                        [{ list: "ordered" }, { list: "bullet" }], // Lists
                        [{ script: "sub" }, { script: "super" }], // Subscript/Superscript
                        [{ align: [] }], // Alignment
                        ["link", "image"], // Links and images
                        ["clean"], // Clear formatting
                    ],
                },
            });

            quillRef.current = editor; // Persist the Quill instance

            // Listen for text changes and pass content to the parent
            editor.on("text-change", () => {
                const content = editor.root.innerHTML; // Get HTML content
                onChange(content);
            });
        }

        // Cleanup to prevent memory leaks (optional for strict mode)
        return () => {
            if (quillRef.current) {
                quillRef.current.off("text-change");
                quillRef.current = null;
            }
        };
    }, [onChange]);

    return (
        <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Description
            </label>
            <div
                ref={editorRef}
                className="mt-2 border rounded-lg dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-blue-400 focus:outline-none"
                style={{ height: "200px" }}
            ></div>
        </div>
    );
};

export default DescriptionEditor;
