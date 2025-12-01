import React, { useState } from 'react';
import { JournalModule } from './components/Journal/JournalModule';
import { CryptoModule } from './components/Crypto/CryptoModule';
import { Book, LineChart, BrainCircuit } from 'lucide-react';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<'journal' | 'crypto'>('journal');

  return (
    <div className="min-h-screen bg-slate-950 bg-grid text-slate-200 font-sans selection:bg-neon-blue selection:text-slate-900 flex flex-col md:flex-row overflow-hidden relative">
      
      {/* Background Ambient Glows */}
      <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-neon-purple/5 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />

      {/* Mobile Header */}
      <div className="md:hidden bg-slate-900/80 backdrop-blur-md border-b border-slate-800 p-4 flex justify-between items-center z-50 sticky top-0">
         <div className="flex items-center gap-2">
             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
                <BrainCircuit className="text-white w-5 h-5" />
             </div>
             <span className="font-bold text-white tracking-tight">Trade & Reflect</span>
         </div>
      </div>

      {/* Desktop Sidebar */}
      <nav className="hidden md:flex flex-col w-20 lg:w-72 bg-slate-900/40 backdrop-blur-xl border-r border-white/5 h-screen z-40 relative">
        <div className="p-6 flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center shadow-lg shadow-neon-blue/20">
             <BrainCircuit className="text-white w-6 h-6" />
          </div>
          <div className="hidden lg:block">
            <h1 className="font-bold text-lg text-white leading-tight">Trade & Reflect</h1>
            <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Pro Terminal</p>
          </div>
        </div>

        <div className="flex-1 space-y-2 px-4">
          <div className="text-[10px] font-bold text-slate-600 uppercase tracking-widest px-2 mb-2 hidden lg:block">Modules</div>
          <NavItem 
            icon={<Book size={20} />} 
            label="Journal" 
            desc="Daily reflection & mood"
            isActive={activeModule === 'journal'} 
            onClick={() => setActiveModule('journal')} 
          />
          <NavItem 
            icon={<LineChart size={20} />} 
            label="Trading Log" 
            desc="PnL, Strategy & Analytics"
            isActive={activeModule === 'crypto'} 
            onClick={() => setActiveModule('crypto')} 
          />
        </div>

        <div className="p-6 border-t border-white/5">
           <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
                  <span className="font-bold text-xs">U</span>
              </div>
              <div className="hidden lg:block">
                  <p className="text-sm font-medium text-white">Local User</p>
                  <p className="text-xs text-slate-500">Offline Mode</p>
              </div>
           </div>
        </div>
      </nav>

      {/* Mobile Bottom Tab Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-lg border-t border-slate-800 flex justify-around p-3 z-50 pb-safe">
          <button 
             onClick={() => setActiveModule('journal')}
             className={`flex flex-col items-center gap-1 transition-colors ${activeModule === 'journal' ? 'text-neon-blue' : 'text-slate-500'}`}
          >
             <Book size={24} strokeWidth={activeModule === 'journal' ? 2.5 : 2} />
             <span className="text-[10px] font-medium">Journal</span>
          </button>
          <button 
             onClick={() => setActiveModule('crypto')}
             className={`flex flex-col items-center gap-1 transition-colors ${activeModule === 'crypto' ? 'text-neon-green' : 'text-slate-500'}`}
          >
             <LineChart size={24} strokeWidth={activeModule === 'crypto' ? 2.5 : 2} />
             <span className="text-[10px] font-medium">Crypto</span>
          </button>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 h-[calc(100vh-64px)] md:h-screen overflow-hidden relative z-10">
        
        <div className="h-full p-4 md:p-8 overflow-y-auto overflow-x-hidden relative custom-scrollbar">
          <header className="mb-8 flex justify-between items-end animate-fade-in">
             <div>
               <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">
                 {activeModule === 'journal' ? 'Daily Reflection' : 'Trading Center'}
               </h2>
               <p className="text-slate-400 text-sm max-w-md leading-relaxed">
                 {activeModule === 'journal' 
                   ? 'Master your psychology. Log your thoughts to visualize your emotional trends.' 
                   : 'Data-driven execution. Track every trade to identify your edge and leaks.'}
               </p>
             </div>
             <div className="hidden md:block text-right">
                <div className="text-xs font-mono text-neon-blue mb-1">SYSTEM ONLINE</div>
                <div className="text-sm font-medium text-slate-300">
                  {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
                </div>
             </div>
          </header>

          <div className="h-full pb-20">
            {activeModule === 'journal' ? <JournalModule /> : <CryptoModule />}
          </div>
        </div>
      </main>
    </div>
  );
};

// Sub-component for Navigation Items
const NavItem = ({ icon, label, desc, isActive, onClick }: { icon: React.ReactNode, label: string, desc: string, isActive: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-300 group border relative overflow-hidden ${
      isActive 
        ? 'bg-slate-800/80 border-slate-700 shadow-lg' 
        : 'border-transparent hover:bg-slate-800/50 hover:border-slate-700/50 text-slate-400 hover:text-white'
    }`}
  >
    {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-neon-blue rounded-l-xl"></div>}
    
    <div className={`transition-all duration-300 p-2 rounded-lg ${isActive ? 'bg-neon-blue text-white shadow-lg shadow-neon-blue/25' : 'bg-slate-800 group-hover:bg-slate-700 text-slate-400 group-hover:text-white'}`}>
      {icon}
    </div>
    <div className="text-left hidden lg:block">
      <div className={`font-semibold text-sm ${isActive ? 'text-white' : ''}`}>{label}</div>
      <div className="text-[10px] text-slate-500 font-medium">{desc}</div>
    </div>
  </button>
);

export default App;