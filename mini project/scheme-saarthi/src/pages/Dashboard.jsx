import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUserStore } from '../stores/userStore';
import { useApplicationStore } from '../stores/applicationStore';
import GlassCard from '../components/GlassCard';
import StatusPill from '../components/StatusPill';
import { MapPinIcon as LocationMarkerIcon, PhoneIcon, IdentificationIcon, CheckCircleIcon, XCircleIcon, ExclamationCircleIcon as ExclamationIcon, DocumentTextIcon, ChatBubbleLeftRightIcon as ChatAlt2Icon, MicrophoneIcon, SparklesIcon } from '@heroicons/react/24/outline';

const Dashboard = () => {
  const { user } = useUserStore();
  const { applications, recommendations, setActiveDiagnosis } = useApplicationStore();
  const [personalOpen, setPersonalOpen] = useState(true);
  
  const getDocIcon = (status) => {
    switch(status) {
      case 'valid': return <CheckCircleIcon className="w-5 h-5 text-green-500" />;
      case 'pending': return <XCircleIcon className="w-5 h-5 text-red-500" />;
      case 'expired': return <ExclamationIcon className="w-5 h-5 text-yellow-500" />;
      default: return <IdentificationIcon className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
      {/* LEFT COLUMN: Profile */}
      <div className="lg:col-span-3 space-y-6">
        <GlassCard className="sticky top-24 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-saffron via-white to-green-500 animate-pulse-slow"></div>
          <div className="flex items-center gap-4 mb-6 pt-2">
            <div className="w-16 h-16 rounded-full bg-blue text-white flex justify-center items-center text-2xl font-bold shadow-lg shadow-blue/50">
              {user.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-bold font-hindi">{user.name}</h2>
              <div className="flex items-center gap-1 text-sm text-blue-200">
                <PhoneIcon className="w-4 h-4" /> {user.mobile}
              </div>
            </div>
          </div>
          
          <div className="space-y-2 text-sm text-gray-100 mb-6">
            <div className="flex items-center gap-2">
              <LocationMarkerIcon className="w-4 h-4" /> {user.location} | {user.locale === 'hi' ? 'हिंदी' : 'English'}
            </div>
            <div className="flex justify-between items-center bg-black/20 p-2 rounded-lg">
              <span>Applications: <strong className="text-white">7</strong></span>
              <span>Success: <strong className="text-success">71%</strong></span>
            </div>
          </div>
          
          <div className="border-t border-white/20 pt-4 cursor-pointer" onClick={() => setPersonalOpen(!personalOpen)}>
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold text-lg flex items-center gap-2">📋 Details</h3>
              <span>{personalOpen ? '▲' : '▼'}</span>
            </div>
            <AnimatePresence>
              {personalOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="space-y-4 pt-2 overflow-hidden"
                >
                  <div className="space-y-1">
                    <p className="text-xs text-blue-200 mb-1">Income: ₹{(user.income / 100000).toFixed(1)}L/year</p>
                    <input type="range" className="w-full accent-saffron" min="100000" max="1000000" value={user.income} readOnly/>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="bg-white/10 px-2 py-1 rounded">Family: {user.family}</span>
                    <span className="bg-white/10 px-2 py-1 rounded">Caste: {user.caste}</span>
                    <span className="bg-white/10 px-2 py-1 rounded">{user.locationType}</span>
                  </div>
                  <div className="flex gap-2">
                    {user.bplEligible && <span className="bg-success/20 text-green-200 px-2 py-1 rounded text-xs font-bold border border-success/30">BPL ✓</span>}
                    {user.pmayPriority && <span className="bg-saffron/20 text-orange-200 px-2 py-1 rounded text-xs font-bold border border-saffron/30">PMAY Priority ✓</span>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <div className="border-t border-white/20 mt-4 pt-4">
            <h3 className="font-semibold text-lg mb-3">📄 Documents</h3>
            <div className="space-y-2">
              {Object.entries(user.documents).map(([key, val]) => (
                <div key={key} className="flex justify-between items-center text-sm bg-black/10 p-2 rounded-lg">
                  <span className="capitalize">{key.replace('Cert', '')}</span>
                  <div className="flex items-center gap-2">
                    <span className="capitalize text-xs text-gray-300">{val}</span>
                    {getDocIcon(val)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>

      {/* MIDDLE COLUMN: Applications */}
      <div className="lg:col-span-6 space-y-6">
        <h2 className="text-2xl font-bold mb-2">Application Status</h2>
        
        {applications.map((app, index) => (
          <GlassCard key={app.id} className={`relative overflow-hidden ${app.status === 'rejected' ? 'ring-2 ring-red-400' : ''}`}>
            {app.status === 'rejected' && (
              <div className="absolute top-0 right-0 bg-red-500/20 w-32 h-32 blur-3xl rounded-full translate-x-10 -translate-y-10"></div>
            )}
            
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold flex items-center gap-3">
                  {app.scheme}
                  <StatusPill status={app.status} />
                </h3>
                <p className="text-sm font-mono text-gray-300 mt-1">{app.ref}</p>
              </div>
              <p className="text-sm text-gray-300">Filed: {app.date}</p>
            </div>
            
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-1">
                <span>{app.status === 'rejected' ? 'Fix Progress' : 'Approval Progress'}</span>
                <span className="font-bold">{app.progress}%</span>
              </div>
              <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${app.progress}%` }}
                  transition={{ duration: 1, delay: index * 0.2 }}
                  className={`h-full ${app.status === 'rejected' ? 'bg-saffron' : app.status === 'approved' ? 'bg-success' : 'bg-blue'}`}
                />
              </div>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {app.status === 'rejected' && (
                <>
                  <button onClick={() => setActiveDiagnosis(app.id)} className="btn-primary text-sm bg-red-500 py-2">
                    Diagnose & Fix
                  </button>
                  <button className="btn-secondary text-sm py-2">Reapply</button>
                  <button className="btn-secondary text-sm py-2 flex items-center gap-1"><DocumentTextIcon className="w-4 h-4"/> RTI Draft</button>
                </>
              )}
              {app.status === 'pending' && (
                <button className="btn-secondary text-sm py-2">Remind Department</button>
              )}
              {app.status === 'approved' && (
                <button className="btn-primary text-sm py-2 bg-success">View Certificate</button>
              )}
            </div>
          </GlassCard>
        ))}
      </div>

      {/* RIGHT COLUMN: Recommendations */}
      <div className="lg:col-span-3 space-y-6">
        <GlassCard>
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">🎯 Top Schemes</h3>
          <div className="space-y-3">
            {recommendations.map((rec, i) => (
              <div key={i} className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/10 hover:bg-white/10 transition-all cursor-pointer">
                <span className="font-semibold">{rec.scheme}</span>
                <span className="text-success font-bold text-sm bg-success/20 px-2 py-1 rounded">{rec.match}% Match</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-lg font-bold mb-4">📈 App Timeline</h3>
          <div className="space-y-4">
            {['Filed Week 1', 'Rejected', 'Fixing', 'Resubmit'].map((step, i, arr) => (
              <div key={i} className="flex items-center gap-4">
                <div className="relative flex flex-col items-center">
                  <div className={`w-4 h-4 rounded-full ${i < 3 ? 'bg-saffron' : 'bg-white/30'}`} />
                  {i !== arr.length - 1 && <div className={`w-0.5 h-6 ${i < 2 ? 'bg-saffron' : 'bg-white/30'} mt-1`}/>}
                </div>
                <div className={`text-sm ${i < 3 ? 'text-white' : 'text-gray-400'}`}>{step}</div>
              </div>
            ))}
          </div>
        </GlassCard>
        
        <GlassCard className="bg-gradient-to-br from-blue/40 to-purple-600/40 border-blue/50">
          <h3 className="font-bold mb-3 flex items-center gap-2"><ChatAlt2Icon className="w-5 h-5"/> Quick Actions</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <button className="bg-white/20 hover:bg-white/30 p-2 rounded-lg text-center flex flex-col items-center gap-1 justify-center h-20 transition-all">
              <MicrophoneIcon className="w-6 h-6"/>
              Voice Saarthi
            </button>
            <button className="bg-white/20 hover:bg-white/30 p-2 rounded-lg text-center flex flex-col items-center gap-1 justify-center h-20 transition-all">
              <DocumentTextIcon className="w-6 h-6"/>
              Scan Docs
            </button>
            <button className="bg-white/20 hover:bg-white/30 p-2 rounded-lg text-center flex flex-col items-center gap-1 justify-center h-20 transition-all col-span-2">
              <SparklesIcon className="w-6 h-6"/>
              Eligibility Test
            </button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default Dashboard;
