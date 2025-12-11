import React from 'react';
import { User, Phone, CheckCircle, XCircle, Clock } from 'lucide-react';

export interface Lead {
    id: number;
    name: string;
    number: string;
    status: 'New' | 'Called' | 'Qualified' | 'Bad Number' | 'DNC';
    score: number;
}

interface LeadListProps {
    leads: Lead[];
    onSelectLead: (lead: Lead) => void;
}

const statusColor = (status: string) => {
    switch (status) {
        case 'Qualified': return 'text-green-400 border-green-400/30 bg-green-400/10';
        case 'Bad Number': return 'text-red-400 border-red-400/30 bg-red-400/10';
        case 'Called': return 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10';
        default: return 'text-blue-400 border-blue-400/30 bg-blue-400/10';
    }
};

const LeadList: React.FC<LeadListProps> = ({ leads, onSelectLead }) => {
    return (
        <div className="h-full overflow-y-auto pr-2 custom-scrollbar">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <User size={20} className="text-primary" />
                Leads Queue
            </h2>
            <div className="space-y-3">
                {leads.map(lead => (
                    <div
                        key={lead.id}
                        onClick={() => onSelectLead(lead)}
                        className="glass-panel p-4 cursor-pointer hover:bg-glass-hover transition-all group border-l-4 border-l-transparent hover:border-l-primary"
                    >
                        <div className="flex justify-between items-start mb-1">
                            <h3 className="font-semibold text-lg">{lead.name}</h3>
                            <span className={`px-2 py-0.5 rounded text-xs border ${statusColor(lead.status)}`}>
                                {lead.status}
                            </span>
                        </div>
                        <div className="flex items-center text-text-muted text-sm gap-2">
                            <Phone size={14} />
                            {lead.number}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LeadList;
