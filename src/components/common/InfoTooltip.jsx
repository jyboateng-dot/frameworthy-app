import React from 'react';
import { Info } from 'lucide-react';

// The app's small raised "i" with a glassmorphic hint. Shows on hover, and on tap or keyboard focus.
// align="left" opens the hint rightwards, for icons sitting near the left edge of the screen.
const InfoTooltip = ({ text, align = 'center' }) => (
    <span tabIndex={0} role="button" aria-label={text} className="group relative inline-block cursor-help ml-[2px] align-super select-none -translate-y-[1.5px] focus:outline-none">
        <span className="block opacity-35 transition-opacity group-hover:opacity-85 group-focus:opacity-85">
            <Info size={9} strokeWidth={2.5} className="text-stone-600" />
        </span>
        <span role="tooltip" className={`absolute bottom-full mb-1.5 hidden group-hover:block group-focus:block w-52 p-3 bg-stone-900/95 backdrop-blur-sm text-stone-100 text-[10px] font-normal leading-relaxed rounded-xl shadow-xl border border-stone-850 pointer-events-none z-50 text-center normal-case tracking-normal ${align === 'left' ? '-left-3' : 'left-1/2 -translate-x-1/2'}`}>
            <span className={`absolute top-full border-4 border-transparent border-t-stone-900/95 ${align === 'left' ? 'left-3.5' : 'left-1/2 -translate-x-1/2'}`} />
            {text}
        </span>
    </span>
);

export default InfoTooltip;
