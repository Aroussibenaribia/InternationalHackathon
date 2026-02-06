import React, { useState } from 'react';
import { Mic, MicOff } from 'lucide-react';
import clsx from 'clsx';

const VoiceToTextButton = ({ onToggle }) => {
    const [isListening, setIsListening] = useState(false);

    const handleClick = () => {
        const newState = !isListening;
        setIsListening(newState);
        if (onToggle) onToggle(newState);
    };

    return (
        <button
            onClick={handleClick}
            className={clsx(
                "flex items-center justify-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 font-medium",
                isListening
                    ? "bg-red-500 text-white shadow-lg shadow-red-500/30 animate-pulse"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            )}
        >
            {isListening ? (
                <>
                    <Mic className="w-4 h-4" />
                    <span className="text-sm">Listening...</span>
                </>
            ) : (
                <>
                    <MicOff className="w-4 h-4" />
                    <span className="text-sm">Voice Input</span>
                </>
            )}
        </button>
    );
};

export default VoiceToTextButton;
