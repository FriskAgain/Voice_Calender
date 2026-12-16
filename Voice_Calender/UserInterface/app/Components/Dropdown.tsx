'use client'
import { useState } from 'react';
import { FaCaretDown} from 'react-icons/fa';

export default function Dropdown(){
    const [isOpen, setIsOpen] = useState(false);
    const [selectedPage, setSelectedPage] = useState('Select Page');

    const pages = ['Practice', 'Calender', 'Progress Overview', 'Resources', 'Settings'];
    
    const toggleDropdown = () => {setIsOpen(!isOpen);};
    
    const handleSelect = (page) => {setSelectedPage(page); setIsOpen(false);};

    return(
        <div className="flex justify-center min-h-screen">
            <div className="relative inline-block text-left">
                {/* Dropdown button */}
                <button
                    type="button"
                    className="Inline-flex justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-black hover:bg-gray-50" onClick={toggleDropdown}>
                        {selectedPage} <FaCaretDown className="ml-2" />
                    </button>

                    {/* Dropdown menu */}
                    {isOpen && (
                        <div className="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
                            <div className="py-1">
                                {pages.map((page, index) => (
                                    <a
                                        key={index}
                                        href="#"
                                        className="block px-4 py-2 text-sm text-black hover:bg-grey-100" onClick={() => handleSelect(page)}
                                    >
                                        {page}
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
        </div>
    );
}