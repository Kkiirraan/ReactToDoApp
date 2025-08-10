import React, { useState, useEffect } from "react";
import { Calendar, Clock, Mail, Bell, X, Smile} from "lucide-react"; // X for close button
import { useEditor, EditorContent } from '@tiptap/react';

import StarterKit from '@tiptap/starter-kit';
// You can also import specific extensions if you want more granular control or additional features
import Document from '@tiptap/extension-document';
import Paragraph from '@tiptap/extension-paragraph';
import Text from '@tiptap/extension-text';
import Heading from '@tiptap/extension-heading'; // For headings
import BulletList from '@tiptap/extension-bullet-list'; // For bullet lists
import OrderedList from '@tiptap/extension-ordered-list'; // For numbered lists
import ListItem from '@tiptap/extension-list-item'; // For list items within lists
import CodeBlock from '@tiptap/extension-code-block'; // For code blocks
import Blockquote from '@tiptap/extension-blockquote'; // For blockquotes
import Underline from '@tiptap/extension-underline'; // For underline text

import TiptapToolbar from './TiptapToolbar';
// Material UI Date/Time Picker Imports
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'; // Adapter for date-fns
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { TextField } from '@mui/material';

import EmojiPicker from 'emoji-picker-react';
import {COLLECTION_ID, database, DATABASE_ID} from "../config/Appwrite.js";

import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const PopupCard = ({ onClose, onSubmit }) => {
    // State to manage form data
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        date: "", // Stores 'YYYY-MM-DD' for date picker
        time: "", // Stores 'HH:MM' for time picker
        emailNotification: false,
        normalNotification: false, // Renamed to notifyInApp when submitting
    });

    // State for validation errors (whether a field is invalid)
    const [errors, setErrors] = useState({
        title: false,
        date: false,
        time: false,
    });
    // State to trigger shaking animation
    const [shaking, setShaking] = useState({
        title: false,
        date: false,
        time: false,
    });

    // New state to track if the form has been submitted at least once
    const [formSubmitted, setFormSubmitted] = useState(false);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);

    const currentDateTime = new Date();

    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                heading: false, // Disable StarterKit's default Heading
                blockquote: false, // Disable StarterKit's default Blockquote
                codeBlock: false, // Disable StarterKit's default CodeBlock
            }),
            // Add specific extensions you want to use and configure
            Document,
            Paragraph,
            Text,
            Heading.configure({ level: [1, 2, 3] }), // Configure Heading to support h1, h2, h3
            BulletList,
            OrderedList,
            ListItem,
            CodeBlock,
            Blockquote,
            Underline, // Add the Underline extension
        ],
        // Set initial content of the editor when it loads
        // This is important if you were to pass `initialData` for editing existing tasks.
        content: formData.description,
        // Callback function fired whenever the editor's content changes
        onUpdate: ({ editor }) => {
            // Update the form's description state with the new HTML content from the editor
            setFormData((prevData) => ({
                ...prevData,
                description: editor.getHTML(), // Get the HTML content
            }));
        },
        // Props for the editor's editable DOM element
        editorProps: {
            attributes: {
                class: 'min-h-[150px] max-h-[400px] overflow-y-auto p-3 prose dark:prose-invert focus:outline-none',
            },
        },
    });
    const [loading, setLoading] = useState(false);

    // Effect to reset form data when the modal is opened/closed (or if initialData were passed)
    useEffect(() => {
        setFormData({
            title: "",
            description: "",
            date: "",
            time: "",
            emailNotification: false,
            normalNotification: false,
        });
        setErrors({ title: false, date: false, time: false });
        setShaking({ title: false, date: false, time: false });
        setFormSubmitted(false);
        setShowEmojiPicker(false); // Reset emoji picker visibility

        if (editor) {
            editor.commands.clearContent(true); // `true` keeps history, `false` clears it
        }
    }, [editor]); // Empty dependency array means this runs once on mount

    const handleDateChange = (date) => {
        setFormData((prevData) => ({
            ...prevData,
            date,
        }));
    };

    const handleTimeChange = (time) => {
        setFormData((prevData) => ({
            ...prevData,
            time,
        }));
    };

    const isToday = (date) => {
        const today = new Date();
        return (
            date.getDate() === today.getDate() &&
            date.getMonth() === today.getMonth() &&
            date.getFullYear() === today.getFullYear()
        );
    };
    // Handler for selecting an emoji
    const onEmojiClick = (emojiObject) => {
        setFormData((prevData) => ({
            ...prevData,
            title: prevData.title + emojiObject.emoji, // Append selected emoji to the title
        }));
        setShowEmojiPicker(false); // Close picker after selection
    };

    // Handles changes for all input fields (text, date, time, checkboxes)
    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: type === "checkbox" ? checked : value,
        }));
        // Clear specific error if user starts typing/selecting, even if form has been submitted
        if (errors[name]) {
            setErrors((prevErrors) => ({ ...prevErrors, [name]: false }));
        }
    };

    // Handles form submission
    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent default browser form submission
        // Mark that the form has been submitted
        setFormSubmitted(true);

        // Reset errors and shaking states for the current submission attempt
        setErrors({ title: false, date: false, time: false });
        setShaking({ title: false, date: false, time: false });

        let hasError = false;

        // Validate Task Title
        if (!formData.title.trim()) {
            setErrors((prevErrors) => ({ ...prevErrors, title: true }));
            setShaking((prevShaking) => ({ ...prevShaking, title: true }));
            hasError = true;
        }

        // Validate Date
        if (!formData.date) {
            setErrors((prevErrors) => ({ ...prevErrors, date: true }));
            setShaking((prevShaking) => ({ ...prevShaking, date: true }));
            hasError = true;
        }

        // Validate Time
        if (!formData.time) {
            setErrors((prevErrors) => ({ ...prevErrors, time: true }));
            setShaking((prevShaking) => ({ ...prevShaking, time: true }));
            hasError = true;
        }
        // If there are errors, stop submission and trigger animations
        if (hasError) {
            // Trigger animation class removal after a short delay
            setTimeout(() => {
                setShaking({ title: false, date: false, time: false });
            }, 500); // Matches animation duration
            return;
        }
        setLoading(true); // Start loading

        // Combine date and time into a single ISO string for storage.
        // This is important for consistent date handling in your main App state.
        // Combine date and time (from Date objects) into a single ISO string
        const finalDueDate = new Date(
            formData.date.getFullYear(),
            formData.date.getMonth(),
            formData.date.getDate(),
            formData.time.getHours(),
            formData.time.getMinutes()
         );
        // const newTask = {
        //     name: formData.title, // Map 'title' to 'name' for your main app's task structure
        //     description: formData.description,
        //     dueDate: finalDueDate.toISOString(), // Store as ISO string
        //     status: "pending", // New tasks default to pending
        //     notifyByEmail: formData.emailNotification,
        //     notifyInApp: formData.normalNotification, // Map 'normalNotification' to 'notifyInApp'
        // };
        console.log("DATABASE_ID:", DATABASE_ID);
        try {
            const response = await database.createDocument(
                DATABASE_ID,
                COLLECTION_ID,
                "unique()",
                {
                    title: formData.title,
                    description: formData.description || "", // Default to empty if not provided
                    dateTime: finalDueDate.toISOString(),
                    status: "pending", // Ensure this matches your schema's expected values
                    notifyByEmail: formData.emailNotification,
                    notifyInApp: formData.normalNotification,
                    userId: "anonymous", // Replace `currentUserId` with the actual user ID from your authentication system
                }
            );
            // Success Toast
            toast.success("Task added successfully!", {
                position: "bottom-left",
                autoClose: 3000, // Auto close after 3 seconds
            });
            // onSubmit(newTask); // Call the onSubmit prop passed from App.jsx
            onClose(); // Close the modal after submission
        }
        catch (error) {
            // Error Toast
            toast.error(`Failed to add task: ${error.message}`, {
                position: "bottom-left",
                autoClose: 5000, // Longer time for error messages
            });

            console.error("Error adding task:", error);
        }
        finally {
            setLoading(false); // Stop loading
        }
    };

    // Handles clicks on the backdrop to close the modal
    const handleBackdropClick = (e) => {
        if (showEmojiPicker && !e.target.closest('.emoji-picker-container')) {
            setShowEmojiPicker(false);
            return; // Don't close the entire modal if only closing the picker
        }
        // Only close if the click was directly on the backdrop, not on the modal content
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <LocalizationProvider dateAdapter={AdapterDateFns}>
        <div
            style={{ backgroundColor: "rgba(0, 0, 0, 0.8)" }}
            className="fixed inset-0 bg-black bg-opacity-10 dark:bg-gray-900 dark:bg-opacity-70 flex justify-center items-center z-50 overflow-y-auto p-4 transition-opacity duration-300 ease-out"
            onClick={handleBackdropClick} // Close on backdrop click
        >
            <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-xl shadow-2xl w-full max-w-lg relative transition-colors duration-300 ease-in-out">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200
                               hover:bg-gray-300 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400
                               transition-colors duration-200 ease-in-out"
                    title="Close"
                >
                    <X size={24} />
                </button>
                <h2 className="text-3xl font-bold text-center text-blue-700 dark:text-blue-300 mb-6">
                    <img src="/Google%20Tasks.svg" alt="logo" className="h-13 w-13 inline-block" />
                    Add New Task
                </h2>

                <form onSubmit={handleSubmit} className={`${loading ? "opacity-50 pointer-events-none space-y-6"  : "space-y-6"}`}> {/* Increased space-y for more vertical spacing */}
                    {/* Task Title Input Group */}
                    <div className="relative">
                        <label
                            htmlFor="title"
                            className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
                        >
                            Task Title
                        </label>
                        <div className={`relative flex items-center border rounded-lg shadow-sm
                                             ${(formSubmitted && errors.title) ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}
                                             ${shaking.title ? 'animate-shake' : ''}
                                             bg-gray-50 dark:bg-gray-700 transition-colors duration-300 ease-in-out
                                             focus-within:ring-2 focus-within:ring-blue-400 focus-within:border-blue-400`}>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleInputChange}
                            className={`w-full p-3 pr-10 bg-transparent outline-none border-none
                                               text-gray-900 dark:text-gray-100
                                           ${(formSubmitted && errors.title) ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}
                                           ${shaking.title ? 'animate-shake' : ''}`}
                            placeholder="Enter task title"
                        />
                            <button
                                type="button"
                                onClick={() => setShowEmojiPicker(prev => !prev)}
                                className="absolute inset-y-0 right-0 flex items-center pr-3
                                  text-gray-800 dark:text-gray-200
                                  hover:text-blue-600 dark:hover:text-blue-400
                                    focus:outline-none
                                    transition-colors duration-200 ease-in-out emoji-toggle-button" // Added class for backdrop click handling
                                title="Open Emoji Picker"
                            >
                                <Smile size={20} />
                            </button>
                        </div>
                        {(formSubmitted && errors.title) && (
                            <p className="text-red-500 text-sm mt-1">Required</p>
                        )}
                        {showEmojiPicker && (
                            <div className="absolute z-20 top-full left-0 mt-2 emoji-picker-container rounded-lg shadow-lg overflow-hidden">
                                <EmojiPicker onEmojiClick={onEmojiClick}  />
                            </div>
                        )}
                    </div>

                    {/* Description Textarea - Replaced DescriptionEditor */}
                    <div>
                        <label
                            htmlFor="description"
                            className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
                        >
                            Description
                        </label>
                        <div
                            id="description" // ID to link with label, also for styling wrapper
                            className="tiptap-editor-wrapper
                                       border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm
                                       focus-within:ring-2 focus-within:ring-blue-400 focus-within:border-blue-400 focus-within:outline-none
                                       transition-colors duration-300 ease-in-out
                                       bg-gray-50 dark:bg-gray-700" /* Background for toolbar and editor */
                        >
                            {/* The separate TiptapToolbar component */}
                            <TiptapToolbar editor={editor} /> {/* <--- Pass the editor instance here */}
                            {/* The actual editable content area */}
                            <EditorContent editor={editor} />
                        </div>
                    </div>

                    {/* Date and Time Pickers */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4"> {/* Responsive grid */}
                        {/* Date Picker */}
                        <div>
                            <label
                                htmlFor="date"
                                className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
                            >
                                Date
                            </label>
                            <div className={`relative flex items-center ${(formSubmitted && shaking.date) ? 'animate-shake' : ''}`}>
                                <DatePicker
                                    value={formData.date}
                                    onChange={handleDateChange}
                                    minDate={currentDateTime}
                                    // Render the input field using a TextField component
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            id="date" // Link label to this input
                                            fullWidth
                                            error={formSubmitted && errors.date}

                                        />
                                    )}
                                    // Styling for the calendar pop-up itself (paper component)
                                />
                                {(formSubmitted && errors.date) && (
                                    <p className="text-red-500 text-sm mt-1 absolute -bottom-6 left-0">Required</p>
                                )}
                            </div>
                        </div>

                        {/* Time Picker */}
                        <div>
                            <label
                                htmlFor="time"
                                className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
                            >
                                Time
                            </label>
                            <div className={`relative flex items-center ${(formSubmitted && shaking.time) ? 'animate-shake' : ''}`}>
                                <TimePicker
                                    value={formData.time}
                                    onChange={handleTimeChange}
                                    minTime={isToday(formData.date || new Date()) ? currentDateTime : undefined}
                                    // Render the input field using a TextField component
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            id="time" // Link label to this input
                                            fullWidth
                                            error={formSubmitted && errors.time}
                                            sx={{
                                                // Input styling consistent with your Tailwind inputs
                                                '& .MuiInputBase-root': {
                                                    height: '48px', // Equivalent to p-3, py-3
                                                    borderRadius: '0.5rem', // rounded-lg
                                                    borderColor: (theme) => ((formSubmitted && errors.date) ? '#ef4444' : (theme.palette.mode === 'dark' ? '#4b5563' : '#d1d5db')), // gray-600/gray-300
                                                    transition: 'all 0.3s ease-in-out',
                                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.06)', // shadow-md
                                                    backgroundColor: (theme) => (theme.palette.mode === 'dark' ? '#374151' : '#f9fafb'), // gray-700/gray-50
                                                    paddingLeft: '40px', // Space for icon
                                                },
                                                '& .MuiInputBase-input': {
                                                    color: (theme) => (theme.palette.mode === 'dark' ? '#f3f4f6' : '#1f2937'), // text-gray-100/text-gray-900
                                                },
                                                '& .MuiOutlinedInput-notchedOutline': {
                                                    borderColor: 'transparent !important', // Hide default MUI border
                                                },
                                                // Focus styles to match Tailwind focus
                                                '& .Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                    borderColor: '#3b82f6 !important', // blue-500
                                                    borderWidth: '2px !important',
                                                },
                                                '& .MuiInputBase-root.Mui-focused': {
                                                    backgroundImage: 'linear-gradient(to right, #eff6ff, #e0e7ff)', // focus:bg-gradient-to-r focus:from-blue-50 focus:to-indigo-50
                                                },
                                                '&.Mui-focused .MuiInputBase-root.Mui-focused.Mui-focused': {
                                                    boxShadow: '0 0 0 4px rgba(59, 130, 246, 0.25)', // Tailwind's focus:ring-2
                                                },
                                                // Dark mode specific focus gradient
                                                '@media (prefers-color-scheme: dark)': {
                                                    '& .MuiInputBase-root.Mui-focused': {
                                                        backgroundImage: 'linear-gradient(to right, #374151, #4b5563)', // dark:focus:from-gray-700 dark:focus:to-gray-600
                                                    },
                                                },
                                            }}
                                        />
                                    )}
                                    // Styling for the time picker pop-up itself (paper component)
                                    slotProps={{
                                        popper: {
                                            sx: {
                                                '& .MuiPaper-root': {
                                                    borderRadius: '0.75rem', // rounded-xl
                                                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', // shadow-2xl
                                                    backgroundColor: (theme) => (theme.palette.mode === 'dark' ? '#374151' : '#ffffff'), // bg-white dark:bg-gray-800
                                                    border: '1px solid',
                                                    borderColor: (theme) => (theme.palette.mode === 'dark' ? '#4b5563' : '#d1d5db'), // gray-600/gray-300
                                                },
                                                '& .MuiPickersDay-root': {
                                                    color: (theme) => (theme.palette.mode === 'dark' ? '#e5e7eb' : '#1f2937'),
                                                },
                                                '& .MuiPickersCalendarHeader-label': {
                                                    color: (theme) => (theme.palette.mode === 'dark' ? '#e5e7eb' : '#1f2937'),
                                                },
                                                '& .MuiPickersCalendarHeader-switchHeader button': {
                                                    color: (theme) => (theme.palette.mode === 'dark' ? '#93c5fd' : '#3b82f6'),
                                                },
                                                // Time view specific styling
                                                '& .MuiTimePicker-root, & .MuiMultiSectionDigitalClock-root': {
                                                    backgroundColor: 'transparent', // Ensure no extra background
                                                },
                                                '& .MuiMultiSectionDigitalClockSection-root': {
                                                    backgroundColor: 'transparent',
                                                },
                                                '& .MuiTypography-root': { // Text for hours/minutes
                                                    color: (theme) => (theme.palette.mode === 'dark' ? '#e5e7eb' : '#1f2937'),
                                                },
                                                '& .MuiMultiSectionDigitalClockSection-item': {
                                                    color: (theme) => (theme.palette.mode === 'dark' ? '#e5e7eb' : '#1f2937'), // Default time list item color
                                                    '&.Mui-selected': {
                                                        backgroundColor: '#3b82f6 !important', // blue-600 when selected
                                                        color: '#fff !important', // white text when selected
                                                    },
                                                },
                                            },
                                        },
                                    }}
                                />
                                {(formSubmitted && errors.time) && (
                                    <p className="text-red-500 text-sm mt-1 absolute -bottom-6 left-0">Required</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Notifications Toggles */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                        {/* Email Notification Toggle */}
                        <label className="flex items-center text-sm cursor-pointer text-gray-900 dark:text-gray-100 font-medium">
                            <div
                                className={`w-12 h-6 rounded-full ${
                                    formData.emailNotification ? "bg-blue-600" : "bg-gray-300 dark:bg-gray-600"
                                } relative transition-all duration-300 shadow-inner`}
                                onClick={() =>
                                    setFormData((prevData) => ({
                                        ...prevData,
                                        emailNotification: !prevData.emailNotification,
                                    }))
                                }
                            >
                                <div
                                    className={`w-5 h-5 bg-white rounded-full shadow-md absolute top-0.5 transform ${
                                        formData.emailNotification
                                            ? "translate-x-6"
                                            : "translate-x-0.5"
                                    } transition-all duration-300 ease-in-out`}
                                ></div>
                            </div>
                            <Mail size={20} className="text-blue-600 dark:text-blue-400 ml-3" />
                            <span className="ml-2">Email Notification</span>
                        </label>

                        {/* In-App Notification Toggle */}
                        <label className="flex items-center text-sm cursor-pointer text-gray-900 dark:text-gray-100 font-medium">
                            <div
                                className={`w-12 h-6 rounded-full ${
                                    formData.normalNotification ? "bg-blue-600" : "bg-gray-300 dark:bg-gray-600"
                                } relative transition-all duration-300 shadow-inner`}
                                onClick={() =>
                                    setFormData((prevData) => ({
                                        ...prevData,
                                        normalNotification: !prevData.normalNotification,
                                    }))
                                }
                            >
                                <div
                                    className={`w-5 h-5 bg-white rounded-full shadow-md absolute top-0.5 transform ${
                                        formData.normalNotification
                                            ? "translate-x-6"
                                            : "translate-x-0.5"
                                    } transition-all duration-300 ease-in-out`}
                                ></div>
                            </div>
                            <Bell size={20} className="text-blue-600 dark:text-blue-400 ml-3" />
                            <span className="ml-2">In-App Notification</span>
                        </label>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-3 pt-6 border-t border-gray-200 dark:border-gray-700 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg shadow-md
                                       hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200 ease-in-out font-semibold"
                        >
                            Cancel
                        </button>
                        <button
                        type="submit"
                        disabled={loading}
                        className={`px-6 py-2 rounded-lg shadow-md font-semibold ${
                            loading
                                ? "bg-blue-400 cursor-not-allowed"
                                : "bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200 ease-in-out"
                        }`}
                    >
                        {loading ? (
                            <div className="flex items-center justify-center">
                                <svg
                                    className="animate-spin h-5 w-5 text-white"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                    ></circle>
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8v8H4z"
                                    ></path>
                                </svg>
                                <span className="ml-2">Processing...</span>
                            </div>
                        ) : (
                            "Add Task ✅"
                        )}
                    </button>
                    </div>
                </form>
            </div>
        </div>
        </LocalizationProvider>
    );
};

export default PopupCard;