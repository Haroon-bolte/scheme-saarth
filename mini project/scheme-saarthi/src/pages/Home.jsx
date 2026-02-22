import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MicrophoneIcon, MagnifyingGlassIcon as SearchIcon, SparklesIcon, ShieldCheckIcon, DocumentMagnifyingGlassIcon as DocumentSearchIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import GlassCard from '../components/GlassCard';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    { title: 'Check Eligibility', icon: SparklesIcon, color: 'from-green-400 to-success', path: '/eligibility', desc: 'Find schemes you qualify for in minutes' },
    { title: 'Rejection Analysis', icon: ShieldCheckIcon, color: 'from-orange-400 to-saffron', path: '/chat', desc: 'Understand why applications get rejected' },
    { title: 'Document Vault', icon: DocumentSearchIcon, color: 'from-blue-400 to-blue', path: '/documents', desc: 'Securely manage your scheme documents' },
    { title: 'AI Assistant', icon: MicrophoneIcon, color: 'from-purple-400 to-accent', path: '/chat', desc: 'Talk to Saarthi for any scheme help' },
  ];

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[90vh] text-center px-4 pt-10 pb-20 overflow-hidden">

      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] -z-10 animate-pulse-slow"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-saffron/20 rounded-full blur-[120px] -z-10 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-4xl"
      >


        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight leading-[1.1]">
          Scheme <span className="text-transparent bg-clip-text bg-gradient-to-r from-saffron via-[#FF8C61] to-accent">Saarthi</span>
        </h1>
        
        <h2 className="text-2xl md:text-4xl font-bold mb-8 text-white/90">
          Your Intelligent Guide to <span className="underline decoration-saffron/40 underline-offset-8">Government Benefits</span>
        </h2>
        
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-white/70 mb-12 leading-relaxed">
          Navigate the complex landscape of Indian Government Schemes with ease. 
          Analyze documents, check eligibility, and get expert AI assistance 24/7.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-24">
          <button
            onClick={() => navigate('/chat')}
            className="btn-primary text-xl px-10 py-5 font-bold group"
          >
            Start AI Chat 
            <ArrowRightIcon className="w-6 h-6 ml-2 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => navigate('/documents')}
            className="btn-secondary text-xl px-10 py-5 font-bold"
          >
            Manage Documents
          </button>
        </div>

        {/* Feature Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="h-full"
            >
              <GlassCard 
                className="flex flex-col items-center p-8 gap-4 cursor-pointer h-full border-t border-white/20 group hover:border-white/40 transition-all duration-300" 
                onClick={() => navigate(feature.path)}
              >
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${feature.color} shadow-lg transition-transform group-hover:scale-110`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">{feature.title}</h3>
                  <p className="text-xs text-white/50 leading-tight">{feature.desc}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
