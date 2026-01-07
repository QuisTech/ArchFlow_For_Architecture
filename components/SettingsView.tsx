import React, { useState } from 'react';
import { Settings, Sliders, Bell, Shield, Key, Save, RotateCcw } from 'lucide-react';

const SettingsView: React.FC = () => {
  const [complexityThreshold, setComplexityThreshold] = useState(25);
  const [minCoverage, setMinCoverage] = useState(80);
  const [notifications, setNotifications] = useState({
    email: true,
    slack: false,
    inApp: true
  });

  const Toggle = ({ checked, onChange }: { checked: boolean, onChange: (v: boolean) => void }) => (
    <button 
      onClick={() => onChange(!checked)}
      className={`w-11 h-6 rounded-full transition-colors flex items-center px-1 ${checked ? 'bg-blue-600' : 'bg-slate-700'}`}
    >
      <div className={`w-4 h-4 rounded-full bg-white transition-transform ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Settings className="text-slate-400" /> Platform Settings
          </h1>
          <p className="text-slate-400 mt-1">Configure analysis parameters and system preferences.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 transition-colors text-sm font-medium">
            <RotateCcw size={16} /> Reset
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors text-sm font-medium">
            <Save size={16} /> Save Changes
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Analysis Configuration */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <Sliders size={20} className="text-blue-500" /> Static Analysis Thresholds
          </h3>
          <div className="space-y-8">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-slate-300 text-sm font-medium">Max Cyclomatic Complexity</label>
                <span className="text-blue-400 font-mono text-sm">{complexityThreshold}</span>
              </div>
              <input 
                type="range" 
                min="1" max="50" 
                value={complexityThreshold} 
                onChange={(e) => setComplexityThreshold(Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" 
              />
              <p className="text-xs text-slate-500 mt-2">Functions exceeding this complexity score will trigger a warning.</p>
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-slate-300 text-sm font-medium">Minimum Test Coverage</label>
                <span className="text-emerald-400 font-mono text-sm">{minCoverage}%</span>
              </div>
              <input 
                type="range" 
                min="0" max="100" 
                value={minCoverage} 
                onChange={(e) => setMinCoverage(Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500" 
              />
               <p className="text-xs text-slate-500 mt-2">Components below this coverage percentage will be flagged as critical.</p>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <Bell size={20} className="text-amber-500" /> Notifications & Alerts
          </h3>
          <div className="space-y-4">
             <div className="flex items-center justify-between p-4 bg-slate-950 rounded-lg border border-slate-800">
                <div>
                   <h4 className="text-slate-200 font-medium">Email Reports</h4>
                   <p className="text-xs text-slate-500">Receive weekly architecture health summaries.</p>
                </div>
                <Toggle checked={notifications.email} onChange={(v) => setNotifications({...notifications, email: v})} />
             </div>
             <div className="flex items-center justify-between p-4 bg-slate-950 rounded-lg border border-slate-800">
                <div>
                   <h4 className="text-slate-200 font-medium">Slack Integration</h4>
                   <p className="text-xs text-slate-500">Post critical risks to the engineering channel.</p>
                </div>
                <Toggle checked={notifications.slack} onChange={(v) => setNotifications({...notifications, slack: v})} />
             </div>
             <div className="flex items-center justify-between p-4 bg-slate-950 rounded-lg border border-slate-800">
                <div>
                   <h4 className="text-slate-200 font-medium">In-App Alerts</h4>
                   <p className="text-xs text-slate-500">Show toaster notifications for analysis completion.</p>
                </div>
                <Toggle checked={notifications.inApp} onChange={(v) => setNotifications({...notifications, inApp: v})} />
             </div>
          </div>
        </div>

        {/* API & Security */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <Shield size={20} className="text-purple-500" /> Security & Integrations
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-slate-950 rounded-lg border border-slate-800">
               <div className="flex items-center gap-2 mb-2">
                 <Key size={16} className="text-slate-400" />
                 <span className="text-slate-300 font-medium text-sm">Google Gemini API Key</span>
               </div>
               <div className="flex gap-2">
                 <input 
                   type="password" 
                   value="************************************" 
                   disabled 
                   className="bg-slate-900 border border-slate-700 text-slate-500 text-sm rounded px-3 py-2 flex-1 cursor-not-allowed"
                 />
                 <button className="text-xs text-blue-400 hover:text-blue-300 font-medium px-2">Update</button>
               </div>
               <p className="text-[10px] text-slate-600 mt-2">Key provided via environment variable: <code className="bg-slate-900 px-1 py-0.5 rounded">process.env.API_KEY</code></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;