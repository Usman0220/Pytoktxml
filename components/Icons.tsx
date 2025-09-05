
import React from 'react';

interface IconProps {
  className?: string;
}

export const PythonIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12.002 22A10 10 0 014.28 4.39l.23-.23a10 10 0 117.492 17.84zm-3.003-9.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zm6.002 4.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"></path>
        <path fillRule="evenodd" d="M12.002 2c-4.48 0-8.58 2.55-10.45 6.43a.75.75 0 01-1.3-1.04C2.3 3.1 6.81 0 12.002 0c5.19 0 9.7 3.1 11.75 7.39a.75.75 0 01-1.3 1.04C20.58 4.55 16.48 2 12.002 2z" clipRule="evenodd"></path>
    </svg>
);

export const AndroidIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M21 8.5h-3.5v-3a1.5 1.5 0 00-3 0v3H9.5v-3a1.5 1.5 0 00-3 0v3H3a1.5 1.5 0 00-1.5 1.5v9A1.5 1.5 0 003 20.5h18a1.5 1.5 0 001.5-1.5v-9A1.5 1.5 0 0021 8.5zM8.5 6.5a.5.5 0 011 0v1h-1v-1zm7 0a.5.5 0 011 0v1h-1v-1z"></path>
    </svg>
);

export const ArrowRightIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
);

export const BrainCircuitIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.25 12l.813-2.846a4.5 4.5 0 00-3.09-3.09L13.125 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L19.75 12l-2.717.813a4.5 4.5 0 00-3.09 3.09L13.125 18.75l.813-2.846a4.5 4.5 0 003.09-3.09L18.25 12z" />
    </svg>
);
