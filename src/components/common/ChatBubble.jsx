import React from 'react';
import clsx from 'clsx';
import { User, Headset } from 'lucide-react';
import ToxicityBadge from './ToxicityBadge';

const ChatBubble = ({ message }) => {
    const isAgent = message.sender === 'agent';

    return (
        <div className={clsx("flex w-full mb-4", isAgent ? "justify-end" : "justify-start")}>
            <div className={clsx("flex max-w-[80%] md:max-w-[70%]", isAgent ? "flex-row-reverse" : "flex-row")}>

                {/* Avatar */}
                <div className={clsx(
                    "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
                    isAgent ? "bg-brand-100 text-brand-600 ml-3" : "bg-slate-200 text-slate-600 mr-3"
                )}>
                    {isAgent ? <Headset size={16} /> : <User size={16} />}
                </div>

                {/* Message Content */}
                <div className={clsx(
                    "p-4 rounded-2xl shadow-sm border",
                    isAgent
                        ? "bg-brand-50 border-brand-100 rounded-tr-none"
                        : "bg-white border-slate-200 rounded-tl-none"
                )}>
                    <p className="text-sm text-slate-800 leading-relaxed">{message.text}</p>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100/50">
                        <span className="text-[10px] text-slate-400 font-medium">
                            {message.timestamp}
                        </span>
                        {message.toxicity && message.toxicity > 0 && !isAgent && (
                            <div className="ml-2 transform scale-75 origin-right">
                                <ToxicityBadge score={message.toxicity} size="sm" />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatBubble;
