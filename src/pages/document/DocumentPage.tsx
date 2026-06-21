import React, { useState, useRef, useEffect } from 'react';
import { 
  FileText, Upload, CheckCircle, Clock, AlertCircle, 
  PenTool, Trash2, Download, ShieldCheck, Share2, Filter, ArrowUpDown
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

interface LegalDocument {
  id: string;
  title: string;
  type: string;
  uploadedBy: string;
  date: string;
  status: 'Draft' | 'In Review' | 'Signed';
  size: string;
}

export const DocumentsPage: React.FC = () => {
  // Tabs management: File Manager vs Contracts Desk
  const [activeTab, setActiveTab] = useState<'storage' | 'deals'>('deals');

  const [documents, setDocuments] = useState<LegalDocument[]>(() => {
    const saved = localStorage.getItem('nexus_chamber_docs');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'doc-1', title: 'Pitch Deck 2024.pdf', type: 'Pitch Deck', uploadedBy: 'Sarah Johnson', date: '2024-02-15', status: 'Signed', size: '2.4 MB' },
      { id: 'doc-2', title: 'Financial Projections.xlsx', type: 'Spreadsheet', uploadedBy: 'Sarah Johnson', date: '2024-02-10', status: 'Draft', size: '1.8 MB' },
      { id: 'doc-3', title: 'Seed Round Term Sheet.pdf', type: 'Term Sheet', uploadedBy: 'Michael Rodriguez', date: '2026-06-15', status: 'In Review', size: '2.4 MB' },
      { id: 'doc-4', title: 'Mutual Non-Disclosure Agreement (NDA).pdf', type: 'NDA', uploadedBy: 'Sarah Johnson', date: '2026-06-10', status: 'Signed', size: '1.1 MB' },
    ];
  });

  const [selectedDoc, setSelectedDoc] = useState<LegalDocument | null>(null);
  const [isSigning, setIsSigning] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('nexus_chamber_docs', JSON.stringify(documents));
  }, [documents]);

  const getStatusBadge = (status: LegalDocument['status']) => {
    switch (status) {
      case 'Signed':
        return <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs px-2.5 py-1 flex items-center gap-1 w-fit"><CheckCircle size={12} /> Signed</Badge>;
      case 'In Review':
        return <Badge className="bg-amber-50 text-amber-700 border border-amber-200 text-xs px-2.5 py-1 flex items-center gap-1 w-fit"><Clock size={12} /> In Review</Badge>;
      default:
        return <Badge className="bg-gray-50 text-gray-700 border border-gray-200 text-xs px-2.5 py-1 flex items-center gap-1 w-fit"><AlertCircle size={12} /> Draft</Badge>;
    }
  };

  // --- Canvas E-Signature Pad Core Logic ---
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.strokeStyle = '#1E3A8A';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
  };

  const saveSignature = () => {
    if (!selectedDoc) return;
    setDocuments(prev => prev.map(d => d.id === selectedDoc.id ? { ...d, status: 'Signed' } : d));
    setSelectedDoc(prev => prev ? { ...prev, status: 'Signed' } : null);
    setIsSigning(false);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      
      {/* Dynamic Header with Sub-tabs layout */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Documents Vault</h1>
          <p className="text-sm text-gray-500">Manage your startup's files, deal terms, and legal sheets.</p>
        </div>
        
        {/* Tab switchers to change layout view dynamically */}
        <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-200">
          <button 
            onClick={() => setActiveTab('storage')} 
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeTab === 'storage' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
          >
            All Files
          </button>
          <button 
            onClick={() => setActiveTab('deals')} 
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${activeTab === 'deals' ? 'bg-primary-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
          >
            <ShieldCheck size={14} /> Deals & Contracts Desk
          </button>
        </div>
      </div>

      {activeTab === 'storage' ? (
        /* --- VIEW 1: PRE-EXISTING STORAGE VIEW --- */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-4">
            <Card className="p-5 bg-white border border-gray-200 rounded-xl space-y-4">
              <h3 className="font-bold text-gray-900 text-sm">Storage</h3>
              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Used</span>
                  <span className="font-bold text-gray-900">12.5 GB / 20 GB</span>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-primary-600 h-full w-[62%]" />
                </div>
              </div>
              <div className="pt-2 text-xs space-y-2 text-gray-600">
                <p className="font-semibold text-gray-900">Quick Access</p>
                <p className="hover:text-primary-600 cursor-pointer">Recent Files</p>
                <p className="hover:text-primary-600 cursor-pointer">Shared with Me</p>
                <p className="hover:text-primary-600 cursor-pointer">Starred</p>
                <p className="hover:text-primary-600 cursor-pointer">Trash</p>
              </div>
            </Card>
          </div>
          
          <div className="lg:col-span-2 space-y-3">
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-sm font-bold text-gray-900">All Documents</h3>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="text-xs h-8"><ArrowUpDown size={12} className="mr-1"/> Sort by</Button>
                <Button variant="outline" size="sm" className="text-xs h-8"><Filter size={12} className="mr-1"/> Filter</Button>
              </div>
            </div>
            
            {documents.map((doc) => (
              <Card key={doc.id} className="p-4 bg-white border border-gray-200 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg"><FileText size={20} /></div>
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900">{doc.title}</h4>
                    <p className="text-xs text-gray-400">PDF • {doc.size} • Modified {doc.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <button className="p-1.5 hover:text-gray-600 rounded-md"><Download size={16}/></button>
                  <button className="p-1.5 hover:text-gray-600 rounded-md"><Share2 size={16}/></button>
                  <button className="p-1.5 hover:text-rose-600 rounded-md"><Trash2 size={16}/></button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        /* --- VIEW 2: NEW ENHANCED DEAL & CONTRACT ROOM --- */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Contracts Pipelines Engine */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-sm font-bold text-gray-900">Active Closing Documents</h3>
              <Button onClick={() => window.alert('Upload modal simulation')} className="bg-primary-600 text-white text-xs h-8 px-3 rounded-lg"><Upload size={14} className="mr-1"/> Upload New Contract</Button>
            </div>

            {documents.filter(d => d.type === 'Term Sheet' || d.type === 'NDA').map((doc) => (
              <Card 
                key={doc.id} 
                className={`p-4 bg-white border rounded-xl transition-all cursor-pointer hover:border-primary-400 ${selectedDoc?.id === doc.id ? 'border-primary-500 bg-primary-50/5' : 'border-gray-200'}`}
                onClick={() => { setSelectedDoc(doc); setIsSigning(false); }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-red-50 text-red-600 rounded-xl border border-red-100"><FileText size={22} /></div>
                    <div>
                      <h4 className="font-bold text-sm text-gray-900">{doc.title}</h4>
                      <p className="text-xs text-gray-400">Type: {doc.type} • Owner: {doc.uploadedBy}</p>
                    </div>
                  </div>
                  <div>{getStatusBadge(doc.status)}</div>
                </div>
              </Card>
            ))}
          </div>

          {/* Interactive Inspection & Signature Center */}
          <div className="lg:col-span-1">
            <h3 className="text-sm font-bold text-gray-900 mb-3">Contract Execution Panel</h3>
            
            {!selectedDoc ? (
              <div className="bg-gray-50 border border-dashed border-gray-200 rounded-xl p-8 text-center text-gray-400 text-xs">
                <FileText size={32} className="mx-auto mb-2 text-gray-300" />
                Select an NDA or Term Sheet from the left repo to preview context or sign.
              </div>
            ) : (
              <Card className="p-4 bg-white border border-gray-200 rounded-xl space-y-4 shadow-sm">
                <div>
                  <span className="text-[10px] font-bold text-primary-600 uppercase tracking-wider">Target Contract</span>
                  <h4 className="font-bold text-sm text-gray-900 mt-0.5">{selectedDoc.title}</h4>
                  <div className="mt-2">{getStatusBadge(selectedDoc.status)}</div>
                </div>

                {/* Secure HTML5 preview box */}
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg text-[11px] font-mono text-slate-700 max-h-36 overflow-y-auto space-y-1">
                  <p className="font-bold text-slate-900">BUSINESS NEXUS AGREEMENT STREAM</p>
                  <p>This data segment serves as proof of legal interest in core venture capital operations.</p>
                  <p>All source code assets and metrics remain encrypted via node rules.</p>
                </div>

                {!isSigning ? (
                  <div className="space-y-2 pt-1">
                    {selectedDoc.status !== 'Signed' ? (
                      <Button onClick={() => setIsSigning(true)} className="w-full bg-blue-600 text-white text-xs py-2 rounded-xl flex items-center justify-center gap-1.5"><PenTool size={14}/> Sign Contract</Button>
                    ) : (
                      <div className="bg-emerald-50 text-emerald-800 p-3 rounded-xl border border-emerald-100 text-xs flex gap-2">
                        <ShieldCheck size={16} className="text-emerald-600 mt-0.5 shrink-0"/>
                        <div>
                          <p className="font-bold">Legally Signed</p>
                          <p className="text-[11px] text-emerald-600">E-signature verified. Cryptographic tokens applied.</p>
                        </div>
                      </div>
                    )}
                    <Button variant="outline" className="w-full text-xs py-2 rounded-xl"><Download size={14} className="mr-1"/> Download PDF</Button>
                  </div>
                ) : (
                  /* --- Live Signature Pad Area --- */
                  <div className="bg-slate-900 p-3 rounded-xl text-white space-y-2">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="text-slate-300 font-medium">Draw Signature:</span>
                      <button onClick={clearSignature} className="text-slate-400 hover:text-red-400 text-[10px] flex items-center"><Trash2 size={10} className="mr-0.5"/> Clear</button>
                    </div>
                    
                    <canvas 
                      ref={canvasRef} 
                      width={260} 
                      height={100} 
                      className="bg-white rounded-lg cursor-crosshair w-full"
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={() => setIsDrawing(false)}
                      onMouseLeave={() => setIsDrawing(false)}
                    />
                    
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <Button onClick={() => setIsSigning(false)} className="bg-slate-800 text-slate-300 text-xs py-1.5 rounded-lg">Cancel</Button>
                      <Button onClick={saveSignature} className="bg-emerald-600 text-white text-xs py-1.5 font-bold rounded-lg">Apply Sign</Button>
                    </div>
                  </div>
                )}
              </Card>
            )}
          </div>
          
        </div>
      )}

    </div>
  );
};