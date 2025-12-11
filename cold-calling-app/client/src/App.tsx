import { useState } from 'react';
import Dialer from './components/Dialer';
import LeadList, { type Lead } from './components/LeadList';
import ActiveCall from './components/ActiveCall';
import { LayoutDashboard, Settings } from 'lucide-react';

// Mock Data
const MOCK_LEADS: Lead[] = [
  { id: 1, name: 'John Doe', number: '+15551234567', status: 'New', score: 10 },
  { id: 2, name: 'Alice Smith', number: '+15559876543', status: 'Called', score: 5 },
  { id: 3, name: 'Bob Johnson', number: '+15551112222', status: 'Qualified', score: 20 },
  { id: 4, name: 'Emma Wilson', number: '+15553334444', status: 'New', score: 12 },
  { id: 5, name: 'Michael Brown', number: '+15555556666', status: 'Bad Number', score: 0 },
];

function App() {
  const [currentView, setCurrentView] = useState<'dialer' | 'call'>('dialer');
  const [activeNumber, setActiveNumber] = useState('');
  const [activeLead, setActiveLead] = useState<Lead | null>(null);

  /* eslint-disable @typescript-eslint/no-explicit-any */
  const [device, setDevice] = useState<any>(null);

  // Mock Twilio Setup (In real app, fetch token from backend)
  // useEffect(() => {
  //   const setupDevice = async () => {
  //     const { data } = await axios.post('http://localhost:5000/token');
  //     const newDevice = new Device(data.token);
  //     newDevice.on('ready', () => console.log('Twilio.Device Ready!'));
  //     newDevice.on('error', (error: any) => console.log('Twilio.Device Error: ' + error.message));
  //     setDevice(newDevice);
  //   };
  //   setupDevice();
  // }, []);

  const handleCall = (number: string) => {
    console.log('Calling...', number);
    setActiveNumber(number);
    setCurrentView('call');

    // if (device) {
    //   device.connect({ number });
    // }
  };

  const handleHangup = () => {
    console.log('Hanging up...');
    // if (device) device.disconnectAll();
    setCurrentView('dialer');
    setActiveNumber('');
    setActiveLead(null);
  };

  const handleLeadSelect = (lead: Lead) => {
    setActiveLead(lead);
    // Auto-fill dialer or confirm call? For now, just pre-fill logic if we had it, or auto call.
    // Let's auto call for "Power Dialer" feel
    handleCall(lead.number);
  };

  return (
    <div className="flex h-screen w-full bg-background text-text overflow-hidden">
      {/* Sidebar - Leads */}
      <div className="w-80 glass-panel m-4 mr-0 rounded-r-none border-r-0 flex flex-col p-4 shadow-none">
        <LeadList leads={MOCK_LEADS} onSelectLead={handleLeadSelect} />
      </div>

      {/* Main Content */}
      <div className="flex-1 m-4 ml-0 glass-panel rounded-l-none relative flex flex-col">
        {/* Header */}
        <header className="h-16 border-b border-glass-border flex items-center justify-between px-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center font-bold">CC</div>
            <h1 className="font-bold text-xl tracking-wide">ColdCaller<span className="text-primary font-light">.io</span></h1>
          </div>
          <div className="flex gap-4">
            <button className="p-2 hover:bg-glass-hover rounded-full transition-colors"><Settings size={20} /></button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 flex items-center justify-center p-8 relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none"></div>

          {currentView === 'dialer' ? (
            <Dialer onCall={handleCall} />
          ) : (
            <ActiveCall number={activeNumber} name={activeLead?.name} onHangup={handleHangup} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
