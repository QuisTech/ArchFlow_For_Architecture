import React, { useState } from 'react';
import { MOCK_COMPONENTS, INITIAL_RISKS } from '../constants';
import { analyzeArchitectureRisks } from '../services/geminiService';
import { InsightSource, InsightSeverity, ArchitecturalRisk, ArchitectureComponent } from '../types';
import { Cpu, Server, Database, Layers, BrainCircuit, AlertOctagon, Play, Loader2, AlertTriangle, FileJson, X, Save } from 'lucide-react';

const AnalysisView: React.FC = () => {
  // Initialize with MOCK_COMPONENTS but allow state updates for custom data
  const [components, setComponents] = useState<ArchitectureComponent[]>(MOCK_COMPONENTS);
  const [risks, setRisks] = useState<ArchitecturalRisk[]>(INITIAL_RISKS);
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysisResult, setAiAnalysisResult] = useState<string | null>(null);

  // Import Modal State
  const [showImportModal, setShowImportModal] = useState(false);
  const [importContent, setImportContent] = useState('');
  const [importError, setImportError] = useState<string | null>(null);

  const openImportModal = () => {
    setImportContent(JSON.stringify(components, null, 2));
    setImportError(null);
    setShowImportModal(true);
  };

  const handleImport = () => {
    try {
      const parsed = JSON.parse(importContent);
      if (!Array.isArray(parsed)) throw new Error("Input must be an array of components");
      
      // Basic schema validation could go here
      setComponents(parsed);
      setRisks([]); // Clear old risks as they don't apply to new architecture
      setAiAnalysisResult(null); // Clear old AI results
      setShowImportModal(false);
    } catch (e: any) {
      setImportError(e.message || "Invalid JSON format");
    }
  };

  const handleAiAnalysis = async () => {
    setIsAnalyzing(true);
    setAiAnalysisResult(null);
    try {
      const result = await analyzeArchitectureRisks(components, risks);
      setAiAnalysisResult(result);
      
      // In a real app, the AI would return structured JSON to append to 'risks', 
      // but for this demo, we add a generic "AI Synthesized" marker if the text is generated.
      if (result) {
         const newRisk: ArchitecturalRisk = {
            id: `ai-risk-${Date.now()}`,
            title: 'AI Analysis Complete',
            description: 'The AI has identified potential architectural improvements. See the reasoning panel above.',
            severity: InsightSeverity.MEDIUM,
            source: InsightSource.AI_SYNTHESIS
         };
         setRisks(prev => [newRisk, ...prev]);
      }

    } catch (e) {
      console.error(e);
      setAiAnalysisResult("Failed to generate analysis. Please check your API Key and connection.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'Service': return <Server size={18} />;
      case 'Database': return <Database size={18} />;
      case 'Frontend': return <Layers size={18} />;
      default: return <Cpu size={18} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Healthy': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'Warning': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      case 'Critical': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
      default: return 'text-slate-400';
    }
  };

  return (
    <div className="grid grid-cols-12 gap-6 h-[calc(100vh-8rem)] relative">
      
      {/* Import Modal */}
      {showImportModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl w-full max-w-2xl shadow-2xl flex flex-col max-h-[90%]">
            <div className="p-4 border-b border-slate-800 flex justify-between items-center">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <FileJson size={18} className="text-blue-500"/> Define Architecture Topology
              </h3>
              <button onClick={() => setShowImportModal(false)} className="text-slate-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <div className="p-4 flex-1 flex flex-col min-h-0">
              <p className="text-sm text-slate-400 mb-2">
                Paste your system's component definition JSON below to analyze your specific architecture.
              </p>
              <textarea 
                value={importContent}
                onChange={(e) => setImportContent(e.target.value)}
                className="flex-1 w-full bg-slate-950 border border-slate-800 rounded-lg p-4 font-mono text-xs text-slate-300 focus:outline-none focus:border-blue-500 resize-none"
                spellCheck="false"
              />
              {importError && (
                <div className="mt-2 text-rose-400 text-xs flex items-center gap-2">
                  <AlertOctagon size={12} /> {importError}
                </div>
              )}
            </div>
            <div className="p-4 border-t border-slate-800 flex justify-end gap-3">
              <button 
                onClick={() => setShowImportModal(false)}
                className="px-4 py-2 text-slate-300 hover:text-white text-sm font-medium"
              >
                Cancel
              </button>
              <button 
                onClick={handleImport}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium flex items-center gap-2"
              >
                <Save size={16} /> Load System Definition
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Left: Component Map (Deterministic) */}
      <div className="col-span-12 lg:col-span-7 flex flex-col gap-6 min-h-0">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex-1 flex flex-col min-h-0">
          <div className="flex justify-between items-center mb-6 shrink-0">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Layers className="text-blue-500" /> Component Topology
            </h2>
            <div className="flex items-center gap-2">
                <button 
                  onClick={openImportModal}
                  className="text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <FileJson size={14} /> Import / Edit
                </button>
                <span className="text-xs font-mono text-slate-500 bg-slate-950 border border-slate-800 px-2 py-1 rounded">
                  {components.length} Nodes
                </span>
            </div>
          </div>

          <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar">
            {components.length === 0 ? (
               <div className="text-center py-12 text-slate-500">
                  <Layers size={48} className="mx-auto mb-4 opacity-20" />
                  <p>No components defined.</p>
                  <button onClick={openImportModal} className="text-blue-400 hover:underline mt-2 text-sm">Import JSON definition</button>
               </div>
            ) : components.map((comp) => (
              <div key={comp.id} className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-lg hover:border-slate-700 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg bg-slate-900 text-slate-400`}>
                    {getIcon(comp.type)}
                  </div>
                  <div>
                    <h4 className="text-slate-200 font-medium">{comp.name}</h4>
                    <p className="text-xs text-slate-500 flex gap-2 mt-1">
                      {comp.techStack.map(t => <span key={t}>{t}</span>)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                    <div className="text-right">
                        <div className="text-xs text-slate-500">Complexity</div>
                        <div className="text-sm font-mono text-slate-300">{comp.complexityScore}</div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(comp.status)}`}>
                        {comp.status}
                    </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Insight Engine (Hybrid) */}
      <div className="col-span-12 lg:col-span-5 flex flex-col gap-6 min-h-0">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex-1 flex flex-col min-h-0 relative">
          <div className="flex justify-between items-center mb-6 shrink-0">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <BrainCircuit className="text-purple-500" /> Insight Engine
            </h2>
            <button 
                onClick={handleAiAnalysis}
                disabled={isAnalyzing}
                className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-all disabled:opacity-50 shadow-lg shadow-purple-900/20">
                {isAnalyzing ? <Loader2 size={16} className="animate-spin"/> : <Play size={16} fill="currentColor"/>}
                Run AI Synthesis
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
            {aiAnalysisResult && (
                 <div className="p-4 bg-purple-900/10 border border-purple-500/20 rounded-lg animate-fade-in mb-4">
                    <div className="flex justify-between items-start mb-2 sticky top-0">
                      <h4 className="text-purple-400 text-sm font-bold flex items-center gap-2">
                          <BrainCircuit size={14}/>
                          Gemini Reasoning
                      </h4>
                    </div>
                    <div className="text-slate-300 text-sm leading-relaxed whitespace-pre-line break-words">
                        {aiAnalysisResult}
                    </div>
                 </div>
            )}

            {risks.length === 0 && !aiAnalysisResult && (
               <div className="text-center py-8 text-slate-600 text-sm">
                  Run synthesis to generate insights for your current topology.
               </div>
            )}

            {risks.map((risk) => (
              <div key={risk.id} className="p-4 bg-slate-950 border border-slate-800 rounded-lg group hover:border-slate-700 transition-all">
                 <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                        {risk.severity === InsightSeverity.CRITICAL ? (
                            <AlertOctagon size={16} className="text-rose-500" />
                        ) : (
                            <AlertTriangle size={16} className="text-amber-500" />
                        )}
                        <span className={`text-xs font-bold px-1.5 py-0.5 rounded border 
                            ${risk.severity === InsightSeverity.CRITICAL ? 'border-rose-900 text-rose-500 bg-rose-950' : 
                              risk.severity === InsightSeverity.HIGH ? 'border-orange-900 text-orange-500 bg-orange-950' : 
                              'border-blue-900 text-blue-500 bg-blue-950'}`}>
                            {risk.severity}
                        </span>
                    </div>
                    {risk.source === InsightSource.AI_SYNTHESIS && (
                        <span className="text-[10px] text-purple-400 bg-purple-950/50 px-2 py-0.5 rounded border border-purple-900/50">
                            AI GENERATED
                        </span>
                    )}
                 </div>
                 <h4 className="text-slate-200 font-medium text-sm mb-1">{risk.title}</h4>
                 <p className="text-slate-400 text-xs leading-relaxed">{risk.description}</p>
                 
                 {risk.componentId && (
                     <div className="mt-3 flex items-center gap-2">
                         <div className="h-px bg-slate-800 flex-1"></div>
                         <span className="text-[10px] text-slate-600 font-mono">
                             Linked to: {components.find(c => c.id === risk.componentId)?.name || 'Unknown'}
                         </span>
                     </div>
                 )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisView;