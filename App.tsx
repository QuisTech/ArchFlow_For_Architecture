import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import AnalysisView from './components/AnalysisView';
import DecisionSupport from './components/DecisionSupport';
import SettingsView from './components/SettingsView';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex min-h-screen bg-slate-950 font-sans">
    <Sidebar />
    <main className="flex-1 ml-64 p-8 overflow-hidden overflow-y-auto h-screen">
      {children}
    </main>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<DashboardView />} />
          <Route path="/analysis" element={<AnalysisView />} />
          <Route path="/decisions" element={<DecisionSupport />} />
          <Route path="/settings" element={<SettingsView />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;