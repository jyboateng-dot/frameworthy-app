import React, { useId } from 'react';
import { Info } from 'lucide-react';

// Small superscript "i" info marker with a glassmorphic hover/focus tooltip.
// Shared so the customizer and checkout use the exact same tooltip sign.
const InfoTooltip = ({ text }) => {
    const tipId = useId();
    return (
        <span
            tabIndex={0}
            aria-label="More information"
            aria-describedby={tipId}
            className="group relative inline-block cursor-help ml-[2px] align-super select-none -translate-y-[1.5px] opacity-35 hover:opacity-85 focus:opacity-85 focus:outline-none transition-opacity"
        >
            <Info size={9} strokeWidth={2.5} className="text-stone-600" />
            <span
                id={tipId}
                role="tooltip"
                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover:block group-focus:block w-52 p-3 bg-stone-900/95 backdrop-blur-sm text-stone-100 text-[10px] font-normal leading-relaxed rounded-xl shadow-xl border border-stone-850 pointer-events-none z-50 text-center normal-case tracking-normal"
            >
                <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-stone-900/95" />
                {text}
            </span>
        </span>
    );
};

export default InfoTooltip;
