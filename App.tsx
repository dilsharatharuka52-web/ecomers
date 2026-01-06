
import React, { useState } from 'react';
import { LayoutDashboard, MessageSquareDashed, Settings, HelpCircle, Layers, Scissors, Bell } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { OmniSimulator } from './components/OmniSimulator';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'simulator'>('dashboard');

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-200 sticky top-0 h-screen">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
            <Scissors size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight">Thread & Needle</span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          <NavItem 
            icon={<LayoutDashboard size={20} />} 
            label="Overview" 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')} 
          />
          <NavItem 
            icon={<MessageSquareDashed size={20} />} 
            label="Omni-Simulator" 
            active={activeTab === 'simulator'} 
            onClick={() => setActiveTab('simulator')} 
          />
          <NavItem icon={<Layers size={20} />} label="Automation Flows" />
          <NavItem icon={<Settings size={20} />} label="System Config" />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-50 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-semibold text-slate-600 uppercase">Engine Status</span>
            </div>
            <p className="text-[10px] text-slate-500 mb-3">Model: Gemini 3 Pro Preview</p>
            <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 w-[45%]"></div>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">45% Efficiency Gain Reached</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="lg:hidden flex items-center gap-2">
            <Scissors className="text-indigo-600" size={24} />
            <span className="font-bold">T&N</span>
          </div>
          
          <div className="flex-1 max-w-xl mx-4 hidden md:block">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search orders, tickets, or customers..." 
                className="w-full bg-slate-100 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 transition-all"
              />
              <svg className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 border-2 border-white rounded-full"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200"></div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:block text-right">
                <p className="text-xs font-bold text-slate-900">Admin Console</p>
                <p className="text-[10px] text-slate-500">Superuser</p>
              </div>
              <img 
                src="https://picsum.photos/32/32" 
                alt="Avatar" 
                className="w-8 h-8 rounded-full border border-slate-200"
              />
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="p-6 md:p-8 max-w-7xl mx-auto w-full">
          {activeTab === 'dashboard' ? <Dashboard /> : <OmniSimulator />}
        </div>
      </main>

      {/* Mobile Nav */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center z-50">
        <button onClick={() => setActiveTab('dashboard')} className={`flex flex-col items-center gap-1 ${activeTab === 'dashboard' ? 'text-indigo-600' : 'text-slate-400'}`}>
          <LayoutDashboard size={20} />
          <span className="text-[10px] font-medium">Stats</span>
        </button>
        <button onClick={() => setActiveTab('simulator')} className={`flex flex-col items-center gap-1 ${activeTab === 'simulator' ? 'text-indigo-600' : 'text-slate-400'}`}>
          <MessageSquareDashed size={20} />
          <span className="text-[10px] font-medium">Demo</span>
        </button>
        <button className="text-slate-400 flex flex-col items-center gap-1">
          <Layers size={20} />
          <span className="text-[10px] font-medium">Flows</span>
        </button>
        <button className="text-slate-400 flex flex-col items-center gap-1">
          <Settings size={20} />
          <span className="text-[10px] font-medium">Settings</span>
        </button>
      </div>
    </div>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all ${
      active 
        ? 'bg-indigo-50 text-indigo-600 font-semibold' 
        : 'text-slate-500 hover:bg-slate-50'
    }`}
  >
    {icon}
    <span className="text-sm">{label}</span>
  </button>
);

export default App;
