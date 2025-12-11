import React, { useEffect, useState } from 'react';
import { PhoneOff, Mic, MicOff, Signal } from 'lucide-react';

interface ActiveCallProps {
    number: string;
    name?: string;
    onHangup: () => void;
}

const ActiveCall: React.FC<ActiveCallProps> = ({ number, name, onHangup }) => {
    const [duration, setDuration] = useState(0);
    const [muted, setMuted] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            setDuration(prev => prev + 1);
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (secs: number) => {
        const mins = Math.floor(secs / 60);
        const s = secs % 60;
        return `${mins}:${s < 10 ? '0' : ''}${s}`;
    };

    return (
        <div className="glass-panel p-8 max-w-lg mx-auto flex flex-col items-center animate-in fade-in zoom-in duration-300">
            <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mb-6 relative">
                <div className="absolute inset-0 rounded-full bg-primary/30 animate-ping"></div>
                <Signal size={40} className="text-primary z-10" />
            </div>

            <h2 className="text-2xl font-bold mb-1">{name || 'Unknown'}</h2>
            <p className="text-xl text-primary font-mono mb-8">{number}</p>

            <div className="text-4xl font-mono font-bold tracking-widest mb-12 text-shadow-glow">
                {formatTime(duration)}
            </div>

            <div className="flex gap-6">
                <button
                    onClick={() => setMuted(!muted)}
                    className={`p-4 rounded-full border transition-all ${muted ? 'bg-red-500/20 border-red-500/50 text-red-400' : 'bg-glass border-glass-border hover:bg-glass-hover text-text'}`}
                >
                    {muted ? <MicOff size={24} /> : <Mic size={24} />}
                </button>

                <button
                    onClick={onHangup}
                    className="p-4 rounded-full bg-red-500 hover:bg-red-600 text-white shadow-[0_0_20px_rgba(239,68,68,0.4)] transition-all active:scale-95"
                >
                    <PhoneOff size={32} />
                </button>
            </div>
        </div>
    );
};

export default ActiveCall;
