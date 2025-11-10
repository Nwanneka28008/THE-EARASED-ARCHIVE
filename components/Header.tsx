
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center mb-8 md:mb-12">
      <h1 className="sans-serif text-4xl md:text-5xl font-extrabold text-red-500 tracking-tight leading-tight">
        The Most Brutal Kings in History
      </h1>
      <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
        A journey into the darkest corners of history, where power and cruelty reigned supreme.
      </p>
    </header>
  );
};

export default Header;
