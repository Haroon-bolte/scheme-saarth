import React, { useState, useCallback, useRef } from 'react';
import { CloudArrowUpIcon, DocumentCheckIcon, XMarkIcon, ExclamationTriangleIcon, DocumentTextIcon, CheckCircleIcon, ShieldCheckIcon } from '@heroicons/react/24/solid';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import { fetchSchemeData } from '../api/api';

const Documents = () => {
  const [files, setFiles] = useState([]);
  const [vault, setVault] = useState(() => {
    const saved = localStorage.getItem('saarthi_vault');
    return saved ? JSON.parse(saved) : [];
  });
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const resultRef = useRef(null);

  const updateVault = (newDocs) => {
    const updated = [...vault, ...newDocs];
    setVault(updated);
    localStorage.setItem('saarthi_vault', JSON.stringify(updated));
  };

  const deleteFromVault = (id) => {
    const updated = vault.filter(doc => doc.id !== id);
    setVault(updated);
    localStorage.setItem('saarthi_vault', JSON.stringify(updated));
  };

  const onDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  }, []);

  const onFileSelect = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(Array.from(e.target.files));
    }
  };

  const handleFiles = (newFiles) => {
    setFiles(prev => [...prev, ...newFiles]);
  };

  const addToVault = () => {
    const newDocs = files.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: (file.size / 1024).toFixed(1) + ' KB',
      type: file.type,
      date: new Date().toLocaleDateString()
    }));
    updateVault(newDocs);
    setFiles([]);
  };

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleAnalyze = async () => {
    if (files.length === 0) return;
    setIsLoading(true);
    setError(null);
    setResult(null);

    // Create a natural language query describing the documents
    const fileNames = files.map(f => f.name).join(', ');
    const query = `I have uploaded the following documents: ${fileNames}. Are these sufficient for government scheme applications? Please analyze them.`;

    try {
      const response = await fetchSchemeData(query, "documents");
      setResult(response);
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError("Failed to reach the AI server to analyze documents.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 animate-in fade-in duration-500 space-y-8">
      <div className="flex items-center gap-4 mb-4">
        <DocumentCheckIcon className="w-12 h-12 text-blue" />
        <div>
          <h1 className="text-3xl font-bold">Document Analysis</h1>
          <p className="text-blue-200 text-sm mt-1">Upload your documents to check if they are valid and sufficient.</p>
        </div>
      </div>

      <GlassCard className="p-8 w-full border border-white/20">
        <div 
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
            isDragging ? 'border-saffron bg-saffron/10 scale-[1.02]' : 'border-gray-500 hover:border-gray-400 bg-black/20'
          }`}
        >
          <CloudArrowUpIcon className={`w-20 h-20 mx-auto mb-6 ${isDragging ? 'text-saffron' : 'text-gray-400'}`} />
          <h3 className="text-xl font-semibold mb-2">Drag and drop your documents here</h3>
          <p className="text-gray-400 mb-6">Support for images and PDFs up to 10MB</p>
          
          <input 
            type="file" 
            id="fileInput" 
            className="hidden" 
            multiple 
            onChange={onFileSelect} 
            accept="image/*,.pdf"
          />
          <button 
            onClick={() => document.getElementById('fileInput').click()}
            className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-xl font-semibold transition-all"
          >
            Browse Files
          </button>
        </div>

        {/* Selected Files List */}
        {files.length > 0 && (
          <div className="mt-8">
            <h4 className="font-semibold mb-4 text-gray-300 flex items-center gap-2">
               Selected Files ({files.length})
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
              {files.map((file, i) => (
                <div key={i} className="flex items-center justify-between bg-black/30 p-3 rounded-lg border border-white/10">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <DocumentTextIcon className="w-6 h-6 text-blue-400 shrink-0" />
                    <span className="text-sm truncate">{file.name}</span>
                  </div>
                  <button onClick={() => removeFile(i)} className="text-gray-400 hover:text-red-400 shrink-0 p-1">
                    <XMarkIcon className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <button 
                onClick={addToVault}
                className="flex-1 bg-white/10 hover:bg-white/20 text-white py-4 rounded-xl font-bold transition-all border border-white/10"
              >
                Save to Vault
              </button>
              <button 
                onClick={handleAnalyze}
                disabled={isLoading}
                className={`flex-[2] text-lg py-4 rounded-xl font-bold transition-all shadow-lg flex justify-center items-center gap-2 ${
                  isLoading
                    ? 'bg-white/10 text-white/50 cursor-not-allowed' 
                    : 'btn-primary'
                }`}
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Analyzing Documents...
                  </>
                ) : (
                  <>
                    Analyze Documents <DocumentCheckIcon className="w-6 h-6" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </GlassCard>

      {/* Document Vault Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold flex items-center gap-2 px-2">
          <ShieldCheckIcon className="w-7 h-7 text-saffron" />
          Secure Document Vault
        </h2>
        
        {vault.length === 0 ? (
          <GlassCard className="p-12 text-center text-gray-400 border border-white/5">
            <DocumentTextIcon className="w-16 h-16 mx-auto mb-4 opacity-20" />
            <p>Your vault is empty. Upload and save documents to keep them here.</p>
          </GlassCard>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {vault.map((doc) => (
              <motion.div 
                layout
                key={doc.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="group"
              >
                <GlassCard className="p-4 flex items-center gap-4 relative overflow-hidden group-hover:border-saffron/50 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-blue/10 flex items-center justify-center text-blue shrink-0">
                    <DocumentTextIcon className="w-7 h-7" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <h4 className="font-bold truncate text-sm">{doc.name}</h4>
                    <p className="text-[10px] text-gray-500">{doc.size} • {doc.date}</p>
                  </div>
                  <button 
                    onClick={() => deleteFromVault(doc.id)}
                    className="p-2 hover:bg-red-500/10 rounded-lg text-gray-500 hover:text-red-400 transition-colors"
                  >
                    <XMarkIcon className="w-5 h-5" />
                  </button>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Results Section */}
      <AnimatePresence>
        {error && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl flex items-start gap-3">
             <ExclamationTriangleIcon className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
             <p className="text-red-200">{error}</p>
          </motion.div>
        )}

        {result && (
          <motion.div ref={resultRef} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
             <h2 className="text-2xl font-bold flex items-center gap-2">
               <span className="bg-blue/20 text-blue p-2 rounded-lg"><CheckCircleIcon className="w-6 h-6" /></span>
               Document Analysis Report
             </h2>
             
             {/* Report */}
             <GlassCard className="p-6 border-l-4 border-l-blue">
               <h3 className="text-lg font-semibold text-blue-200 mb-2 flex items-center gap-2">
                 <DocumentCheckIcon className="w-5 h-5" /> Validation Summary
               </h3>
               <p className="text-gray-200 leading-relaxed max-w-none whitespace-pre-wrap">{result.understanding}</p>
             </GlassCard>

             {/* Problems Found */}
             {result.problems_found && result.problems_found.length > 0 && (
               <GlassCard className="p-6 border-l-4 border-l-saffron">
                 <h3 className="text-lg font-semibold text-saffron mb-4 flex items-center gap-2">
                   <ExclamationTriangleIcon className="w-5 h-5" /> Issues Detected
                 </h3>
                 <ul className="space-y-3">
                   {result.problems_found.map((problem, i) => (
                     <li key={i} className="flex gap-3 bg-white/5 p-3 rounded-lg border border-red-500/20">
                       <span className="text-saffron shrink-0 mt-0.5">⚠️</span>
                       <span className="text-gray-200">{problem}</span>
                     </li>
                   ))}
                 </ul>
               </GlassCard>
             )}

             {/* Next Steps */}
             {result.next_steps && result.next_steps.length > 0 && (
               <GlassCard className="p-6 border-l-4 border-l-success">
                 <h3 className="text-lg font-semibold text-green-300 mb-4 flex items-center gap-2">
                   <CloudArrowUpIcon className="w-5 h-5" /> What To Do Next
                 </h3>
                 <ul className="space-y-3">
                   {result.next_steps.map((step, i) => (
                     <li key={i} className="flex gap-3 bg-white/5 p-3 rounded-lg border border-white/5">
                       <span className="bg-success/20 text-success w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-sm font-bold">{i + 1}</span>
                       <span className="text-gray-200">{step}</span>
                     </li>
                   ))}
                 </ul>
               </GlassCard>
             )}

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Documents;
