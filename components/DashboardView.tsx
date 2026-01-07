import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Activity, AlertTriangle, CheckCircle, GitCommit } from 'lucide-react';
import { MOCK_COMPONENTS } from '../constants';

const data = [
  { name: 'Mon', debt: 4000, coverage: 2400 },
  { name: 'Tue', debt: 3000, coverage: 1398 },
  { name: 'Wed', debt: 2000, coverage: 9800 },
  { name: 'Thu', debt: 2780, coverage: 3908 },
  { name: 'Fri', debt: 1890, coverage: 4800 },
  { name: 'Sat', debt: 2390, coverage: 3800 },
  { name: 'Sun', debt: 3490, coverage: 4300 },
];

const StatCard = ({ title, value, sub, icon: Icon, color }: any) => (
  <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-slate-400 text-sm font-medium">{title}</p>
        <h3 className="text-3xl font-bold text-slate-100 mt-2">{value}</h3>
        <p className={`text-sm mt-1 ${sub.includes('+') ? 'text-emerald-400' : 'text-rose-400'}`}>
          {sub} from last week
        </p>
      </div>
      <div className={`p-3 rounded-lg bg-opacity-10 ${color.bg}`}>
        <Icon className={color.text} size={24} />
      </div>
    </div>
  </div>
);

const DashboardView: React.FC = () => {
  const healthyComponents = MOCK_COMPONENTS.filter(c => c.status === 'Healthy').length;
  const criticalComponents = MOCK_COMPONENTS.filter(c => c.status === 'Critical').length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Repository Overview</h1>
          <p className="text-slate-400">Real-time metrics from static analysis and AI synthesis.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm">
          Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Tech Debt" 
          value="12.5%" 
          sub="-2.1%" 
          icon={Activity} 
          color={{ bg: 'bg-indigo-500', text: 'text-indigo-500' }} 
        />
        <StatCard 
          title="Critical Issues" 
          value={criticalComponents}
          sub="+1" 
          icon={AlertTriangle} 
          color={{ bg: 'bg-rose-500', text: 'text-rose-500' }} 
        />
        <StatCard 
          title="Test Coverage" 
          value="76%" 
          sub="+4.5%" 
          icon={CheckCircle} 
          color={{ bg: 'bg-emerald-500', text: 'text-emerald-500' }} 
        />
        <StatCard 
          title="Recent Commits" 
          value="142" 
          sub="+12%" 
          icon={GitCommit} 
          color={{ bg: 'bg-blue-500', text: 'text-blue-500' }} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Technical Debt Trend</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorDebt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                  itemStyle={{ color: '#818cf8' }}
                />
                <Area type="monotone" dataKey="debt" stroke="#6366f1" fillOpacity={1} fill="url(#colorDebt)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Component Health Distribution</h3>
           <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Healthy', val: healthyComponents, fill: '#10b981' },
                { name: 'Warning', val: MOCK_COMPONENTS.filter(c=>c.status==='Warning').length, fill: '#f59e0b' },
                { name: 'Critical', val: criticalComponents, fill: '#ef4444' }
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip cursor={{fill: '#1e293b'}} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }} />
                <Bar dataKey="val" radius={[4, 4, 0, 0]} barSize={50} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
