
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-700/50 sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4">
        <h1 className="text-2xl md:text-3xl font-bold text-center tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-400">
          AI Portrait Artist
        </h1>
        <p className="text-center text-gray-400 mt-1 text-sm">
          Transform Your Photos into Timeless Black & White Art
        </p>
      </div>
    </header>
  );
};
