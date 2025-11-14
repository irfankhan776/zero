
import React from 'react';

const LogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        {...props}
    >
        <path d="M25 25H75L25 75H75" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
        
        {/* Scissors */}
        <g transform="rotate(-30 65 35)">
            {/* Handle 1 */}
            <circle cx="60" cy="20" r="8" stroke="currentColor" strokeWidth="4"/>
            {/* Handle 2 */}
            <circle cx="80" cy="20" r="8" stroke="currentColor" strokeWidth="4"/>
            {/* Blade 1 */}
            <path d="M65 25 L40 50" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
            {/* Blade 2 */}
            <path d="M75 25 L50 50" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
        </g>
    </svg>
);

export default LogoIcon;