import React from 'react';

const SBILogo = ({ size = 24, className = '' }) => {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <mask id="sbi-mask">
                <rect width="24" height="24" fill="white" />
                <circle cx="12" cy="12" r="3.5" fill="black" />
                <rect x="10.5" y="12" width="3" height="12" fill="black" />
            </mask>
            <circle
                cx="12"
                cy="12"
                r="10"
                fill="currentColor"
                mask="url(#sbi-mask)"
            />
        </svg>
    );
};

export default SBILogo;
