import React, { useState } from 'react';
import { Phone, Delete } from 'lucide-react';

interface DialerProps {
    onCall: (number: string) => void;
}

const Dialer: React.FC<DialerProps> = ({ onCall }) => {
    const [number, setNumber] = useState('');

    const handleNumClick = (num: string) => {
        setNumber(prev => prev + num);
    };

    const handleDelete = () => {
        setNumber(prev => prev.slice(0, -1));
    };

    const handleCall = () => {
        if (number) onCall(number);
    };

    const pads = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];

    return (
        <div className="glass-panel p-8 max-w-sm mx-auto flex flex-col items-center">
            <div className="w-full mb-6 relative">
                <input
                    type="text"
                    value={number}
                    readOnly
                    className="glass-input w-full text-3xl text-center tracking-widest h-16 font-mono"
                    placeholder="Enter Number"
                />
                {number && (
                    <button
                        onClick={handleDelete}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-red-400 transition-colors"
                    >
                        <Delete size={20} />
                    </button>
                )}
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
                {pads.map(pad => (
                    <button
                        key={pad}
                        onClick={() => handleNumClick(pad)}
                        className="w-16 h-16 rounded-full glass-panel hover:bg-glass-hover text-2xl font-semibold 
                     transition-all active:scale-95 flex items-center justify-center text-text"
                    >
                        {pad}
                    </button>
                ))}
            </div>

            <button
                onClick={handleCall}
                className="w-20 h-20 rounded-full bg-green-500 hover:bg-green-400 text-white flex items-center justify-center 
                 shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] transition-all active:scale-95"
            >
                <Phone size={32} />
            </button>
        </div>
    );
};

export default Dialer;
