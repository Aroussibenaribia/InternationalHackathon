import React, { useState, useEffect, useRef } from 'react';
import { Send, AlertOctagon, ThumbsUp, ShieldCheck, Zap } from 'lucide-react';
import ChatBubble from '../../components/common/ChatBubble';
import VoiceToTextButton from '../../components/common/VoiceToTextButton';
import ToxicityBadge from '../../components/common/ToxicityBadge';
import { LIVE_CHAT_MESSAGES } from '../../data/dummyData';
import clsx from 'clsx';

const LiveChat = () => {
    const [messages, setMessages] = useState(LIVE_CHAT_MESSAGES);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    // Simulated Analysis State
    const [currentToxicity, setCurrentToxicity] = useState(15);
    const [isFlagged, setIsFlagged] = useState(false);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const newMessage = {
            id: messages.length + 1,
            sender: 'agent',
            text: inputValue,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        };

        setMessages([...messages, newMessage]);
        setInputValue('');

        // Simulate customer response
        setIsTyping(true);
        setTimeout(() => {
            setIsTyping(false);
            const responseId = messages.length + 2;
            const response = {
                id: responseId,
                sender: 'customer',
                text: "I'm still waiting for a resolution!",
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
                toxicity: Math.floor(Math.random() * 40) + 10 // Random low toxicity
            };
            setMessages(prev => [...prev, response]);
            // Update live analysis
            setCurrentToxicity(response.toxicity);
        }, 2000);
    };

    return (
        <div className="flex h-[calc(100vh-8rem)] gap-6">
            {/* Chat Area */}
            <div className="flex-1 flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

                {/* Chat Header */}
                <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="font-semibold text-slate-700">Connecting with Customer #1024</span>
                    </div>
                    <span className="text-xs text-slate-400">Duration: 04:22</span>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50">
                    {messages.map((msg) => (
                        <ChatBubble key={msg.id} message={msg} />
                    ))}
                    {isTyping && (
                        <div className="flex items-center space-x-2 text-slate-400 text-sm ml-4 mb-4">
                            <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce delay-75"></div>
                            <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce delay-150"></div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white border-t border-slate-100">
                    <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
                        <VoiceToTextButton />
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Type your response..."
                            className="flex-1 p-3 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-shadow"
                        />
                        <button
                            type="submit"
                            disabled={!inputValue.trim()}
                            className="p-3 bg-brand-600 text-white rounded-full hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </form>
                </div>
            </div>

            {/* AI Analysis Panel */}
            <div className="w-80 flex flex-col gap-4">
                {/* Live Score Card */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <div className="flex items-center space-x-2 mb-4">
                        <Zap className="w-5 h-5 text-yellow-500" />
                        <h3 className="font-bold text-slate-800">Live Analysis</h3>
                    </div>

                    <div className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-xl border border-slate-100 mb-4">
                        <span className="text-4xl font-bold mb-1 text-slate-800">{currentToxicity}%</span>
                        <span className="text-xs text-slate-500 uppercase tracking-wider">Toxicity Score</span>
                    </div>

                    <div className="space-y-3">
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-slate-500">Sentiment</span>
                            <span className="font-medium text-slate-700">Neutral</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-slate-500">Escalation Risk</span>
                            <span className="font-medium text-green-600">Low</span>
                        </div>
                    </div>
                </div>

                {/* Alerts / Suggestions */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex-1">
                    <h3 className="font-bold text-slate-800 mb-4">AI Suggestions</h3>

                    <div className="space-y-3">
                        <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg text-sm text-blue-800">
                            <div className="flex items-center space-x-2 mb-1 font-semibold">
                                <ThumbsUp className="w-4 h-4" />
                                <span>Suggested Response</span>
                            </div>
                            "I understand your frustration. Let's see how we can fix this together."
                        </div>

                        {currentToxicity > 50 && (
                            <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-800 animate-pulse">
                                <div className="flex items-center space-x-2 mb-1 font-semibold">
                                    <AlertOctagon className="w-4 h-4" />
                                    <span>Abuse Detected</span>
                                </div>
                                Protocol 7B: Do not engage. You may terminate this call.
                            </div>
                        )}

                        <div className="p-3 bg-green-50 border border-green-100 rounded-lg text-sm text-green-800">
                            <div className="flex items-center space-x-2 mb-1 font-semibold">
                                <ShieldCheck className="w-4 h-4" />
                                <span>Policy Check</span>
                            </div>
                            Customer is eligible for full refund per policy.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LiveChat;
