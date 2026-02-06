import React from 'react';
import clsx from 'clsx';
import { TOXICITY_LEVELS } from '../../data/dummyData';

const ToxicityBadge = ({ score, level, size = 'md' }) => {
    // Determine color based on score or level if provided
    let colorClass = 'bg-green-100 text-green-800 border-green-200';
    let label = level || TOXICITY_LEVELS.SAFE;

    if (score !== undefined) {
        if (score > 70) {
            label = TOXICITY_LEVELS.SEVERE;
        } else if (score > 30) {
            label = TOXICITY_LEVELS.MODERATE;
        } else {
            label = TOXICITY_LEVELS.SAFE;
        }
    }

    if (label === TOXICITY_LEVELS.SEVERE) {
        colorClass = 'bg-red-100 text-red-800 border-red-200';
    } else if (label === TOXICITY_LEVELS.MODERATE) {
        colorClass = 'bg-orange-100 text-orange-800 border-orange-200';
    }

    const sizeClasses = {
        sm: 'text-xs px-2 py-0.5',
        md: 'text-sm px-3 py-1',
        lg: 'text-base px-4 py-1.5',
    };

    return (
        <span className={clsx("inline-flex items-center justify-center font-medium rounded-full border", colorClass, sizeClasses[size])}>
            {label} {score !== undefined && `(${score}%)`}
        </span>
    );
};

export default ToxicityBadge;
