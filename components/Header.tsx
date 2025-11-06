import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="py-6 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <a href="#" className="flex items-center space-x-3 group">
                     <svg className="w-10 h-10 text-indigo-500 group-hover:text-indigo-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18v-5.523c0-.853.488-1.633 1.263-2.054l5.474-2.946a2.25 2.25 0 013.027 2.054v5.523c0 .853-.488 1.633-1.263 2.054l-5.474 2.946a2.25 2.25 0 01-3.027-2.054zm0 0v-5.523c0-.853-.488-1.633-1.263-2.054l-5.474-2.946a2.25 2.25 0 00-3.027 2.054v5.523c0 .853.488 1.633 1.263 2.054l5.474 2.946a2.25 2.25 0 003.027-2.054z"></path></svg>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white group-hover:text-gray-300 transition-colors">AR Studio</h1>
                </a>
                <p className="hidden md:block text-indigo-400 font-medium">Create & Share AR Experiences</p>
            </div>
        </header>
    );
};
export default Header;