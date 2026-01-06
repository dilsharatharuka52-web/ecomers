
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { 
  Zap, Users, MessageSquare, ArrowDownRight, 
  CheckCircle, AlertCircle, Clock 
} from 'lucide-react';

const data: any[] = [
  { name: 'Mon', total: 420, automated: 180 },
  { name: 'Tue', total: 450, automated: 210 },
  { name: 'Wed', total: 390, automated: 240 },
  { name: 'Thu', total: 510, automated: 290 },
  { name: 'Fri', total: 480, automated: 310 },
  { name: 'Sat', total: 320, automated: 220 },
  { name: 'Sun', total: 280, automated: 190 },
];

const pieData = [
  { name: 'Automated', value: 45, color: '#10b981' },
  { name: 'Human Assist', value: 55, color: '#6366f1' },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Automation Overview</h1>
          <p className="text-slate-500">Real-time performance of Thread & Needle automation engine.</p>
        </div>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-full flex items-center gap-1">
            <Zap size={12} /> System Live
          </span>
          <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full">
            v4.2-Flash
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Ticket Reduction" 
          value="45%" 
          trend="-12% vs last month" 
          icon={<ArrowDownRight className="text-emerald-500" />} 
          color="emerald"
        />
        <StatCard 
          title="Total Resolution" 
          value="12.4k" 
          trend="+8% growth" 
          icon={<CheckCircle className="text-indigo-500" />} 
          color="indigo"
        />
        <StatCard 
          title="Response Time" 
          value="1.2s" 
          trend="Instant via API" 
          icon={<Clock className="text-amber-500" />} 
          color="amber"
        />
        <StatCard 
          title="Active Channels" 
          value="4" 
          trend="Omni-channel ready" 
          icon={<Users className="text-slate-500" />} 
          color="slate"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <MessageSquare size={18} className="text-indigo-500" />
            Automation Success vs Total Volume
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorAuto" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="total" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorTotal)" />
                <Area type="monotone" dataKey="automated" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorAuto)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
          <h3 className="text-lg font-semibold mb-6 self-start">Volume Split</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 w-full mt-4">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}}></div>
                  <span className="text-slate-600">{item.name}</span>
                </div>
                <span className="font-semibold">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

interface StatCardProps {
  title: string;
  value: string;
  trend: string;
  icon: React.ReactNode;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, trend, icon, color }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-2 rounded-xl bg-${color}-50`}>
        {icon}
      </div>
    </div>
    <h4 className="text-slate-500 text-sm font-medium">{title}</h4>
    <div className="flex items-baseline gap-2 mt-1">
      <span className="text-2xl font-bold text-slate-900">{value}</span>
      <span className={`text-[10px] font-semibold text-${color}-600 uppercase`}>{trend}</span>
    </div>
  </div>
);
