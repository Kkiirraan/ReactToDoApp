import React from 'react';
import { Bold, Italic, Underline, List, ListOrdered, Code, Type } from "lucide-react"; // Lucide icons

// TiptapToolbar component receives the `editor` instance as a prop
const TiptapToolbar = ({ editor }) => {
    // If the editor is not yet initialized, don't render the toolbar
    if (!editor) {
        return null;
    }

    // Common CSS classes for toolbar buttons, dynamically applying active state styles
    const buttonClass = (isActive) => `
        p-2 rounded-md transition-colors duration-200 ease-in-out
        ${isActive ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200'}
        hover:bg-blue-700 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400
        inline-flex items-center justify-center
    `;

    // Common CSS classes for dropdowns (like the heading style selector)
    const dropdownClass = `
        p-2 rounded-md transition-colors duration-200 ease-in-out
        bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200
        hover:bg-blue-700 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400
        w-full sm:w-auto
    `;

    return (
        // Flex container for the toolbar buttons, allowing wrapping on smaller screens
        <div className="flex flex-wrap gap-2 p-2 bg-gray-100 dark:bg-gray-700 border-b border-gray-300 dark:border-gray-600 rounded-t-lg">
            {/* Bold Button */}
            <button
                type="button" // Important for buttons inside a form to prevent accidental submission
                onClick={() => editor.chain().focus().toggleBold().run()}
                className={buttonClass(editor.isActive('bold'))}
                title="Bold"
            >
                <Bold size={18} />
            </button>

            {/* Italic Button */}
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleItalic().run()}
                className={buttonClass(editor.isActive('italic'))}
                title="Italic"
            >
                <Italic size={18} />
            </button>

            {/* Underline Button */}
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleUnderline().run()}
                className={buttonClass(editor.isActive('underline'))}
                title="Underline"
            >
                <Underline size={18} />
            </button>

            {/* Bullet List Button */}
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                className={buttonClass(editor.isActive('bulletList'))}
                title="Bullet List"
            >
                <List size={18} />
            </button>

            {/* Ordered List Button */}
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleOrderedList().run()}
                className={buttonClass(editor.isActive('orderedList'))}
                title="Ordered List"
            >
                <ListOrdered size={18} />
            </button>

            {/* Code Block Button */}
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleCodeBlock().run()}
                className={buttonClass(editor.isActive('codeBlock'))}
                title="Code Block"
            >
                <Code size={18} />
            </button>

            {/* Blockquote Button */}
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleBlockquote().run()}
                className={buttonClass(editor.isActive('blockquote'))}
                title="Blockquote"
            >
                {/* A simple visual representation for the blockquote button */}
                <blockquote className="m-0 p-0 text-current text-sm font-semibold">" "</blockquote>
            </button>

            {/* Heading Style Dropdown */}
            <select
                onChange={(e) => {
                    const level = parseInt(e.target.value);
                    if (level === 0) { // If "Normal text" is selected
                        editor.chain().focus().setParagraph().run();
                    } else { // Otherwise, apply the selected heading level
                        editor.chain().focus().toggleHeading({ level }).run();
                    }
                }}
                // Set the value based on which heading is currently active, defaulting to "Normal text" (0)
                value={
                    editor.isActive('heading', { level: 1 }) ? '1' :
                        editor.isActive('heading', { level: 2 }) ? '2' :
                            editor.isActive('heading', { level: 3 }) ? '3' :
                                '0'
                }
                className={dropdownClass}
                title="Heading Style"
            >
                <option value="0">Normal text</option>
                <option value="1">Heading 1</option>
                <option value="2">Heading 2</option>
                <option value="3">Heading 3</option>
            </select>
        </div>
    );
};

export default TiptapToolbar;
