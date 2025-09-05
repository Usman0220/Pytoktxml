
import React from 'react';
import { PythonIcon, ArrowRightIcon, AndroidIcon } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="text-center py-8 bg-gray-900/50 border-b border-gray-800">
      <div className="flex justify-center items-center gap-4 sm:gap-6 mb-4">
        <PythonIcon className="h-12 w-12 sm:h-16 sm:w-16 text-blue-400" />
        <ArrowRightIcon className="h-8 w-8 sm:h-10 sm:w-10 text-gray-500" />
        <AndroidIcon className="h-12 w-12 sm:h-16 sm:w-16 text-green-400" />
      </div>
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-green-400">
        Py2APK AI Converter
      </h1>
      <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
        Instantly translate your Python scripts into native Android application code using the power of Gemini.
      </p>
    </header>
  );
};
