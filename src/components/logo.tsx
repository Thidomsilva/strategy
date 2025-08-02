import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';

export const StrategyLogo = ({className, ...props}: SVGProps<SVGSVGElement> & { className?: string }) => (
    <svg 
        viewBox="0 0 160 40" 
        xmlns="http://www.w3.org/2000/svg" 
        className={cn("font-sans", className)}
        {...props}
    >
        <text 
            x="0" 
            y="25" 
            fontFamily="Inter, sans-serif"
            fontSize="28" 
            fontWeight="bold" 
            fill="currentColor"
        >
            Strategy
        </text>
        <path 
            d="M125 15 L135 25 L150 10" 
            stroke="#34D399" 
            strokeWidth="4" 
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
        />
         <text 
            x="120" 
            y="38" 
            fontFamily="Inter, sans-serif"
            fontSize="12" 
            fontWeight="bold" 
            fill="currentColor"
        >
            BSC
        </text>
    </svg>
);
