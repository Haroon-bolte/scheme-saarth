import React, { useState, useEffect, useRef } from 'react';
import { SparklesIcon, CheckCircleIcon, ExclamationTriangleIcon, AcademicCapIcon, DocumentTextIcon, ChevronRightIcon } from '@heroicons/react/24/solid';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import { fetchSchemeData } from '../api/api';

const Eligibility = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const resultRef = useRef(null);

  const [formData, setFormData] = useState({
    age: '',
    gender: 'Select Gender',
    state: 'Select State',
    occupation: '',
    annualIncome: '',
    landholding: '',
    category: 'Select Category'
  });

  const states = [
    "Select State", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", 
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", 
    "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", 
    "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", 
    "Uttar Pradesh", "Uttarakhand", "West Bengal"
  ];

  useEffect(() => {
    // Pre-fill from profile if available
    const savedProfile = localStorage.getItem('schemeSaarthiProfile');
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        setFormData({
          age: parsed.age || '',
          gender: parsed.gender || 'Select Gender',
          state: parsed.state || 'Select State',
          occupation: parsed.occupation || '',
          annualIncome: parsed.annualIncome || '',
          landholding: parsed.landholding || '',
          category: parsed.category || 'Select Category'
        });
      } catch (e) {
        console.error("Failed to parse saved profile");
      }
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const generateNaturalLanguageQuery = () => {
    const { age, gender, state, occupation, annualIncome, landholding, category } = formData;
    let query = `I am a ${age} year old ${gender} from ${state}.`;
    if (category !== 'Select Category') query += ` I belong to the ${category} category.`;
    if (occupation) query += ` My occupation is ${occupation}.`;
    if (annualIncome) query += ` My annual income is ₹${annualIncome}.`;
    if (landholding) query += ` I own ${landholding} hectares of land.`;
    query += " What government schemes am I eligible for?";
    return query;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);

    const query = generateNaturalLanguageQuery();

    try {
      const response = await fetchSchemeData(query, "eligibility");
      setResult(response);
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError("Failed to reach the AI server. Please make sure the backend is running.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const formClasses = "w-full bg-black/20 border border-white/20 text-white placeholder-gray-400 px-4 py-3 rounded-xl focus:outline-none focus:border-saffron focus:ring-1 focus:ring-saffron transition-all appearance-none";
  const labelClasses = "block text-sm font-medium text-gray-300 mb-1 ml-1";

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 animate-in fade-in duration-500 space-y-8">
      
      <div className="flex items-center gap-4 mb-4">
        <SparklesIcon className="w-12 h-12 text-success" />
        <div>
          <h1 className="text-3xl font-bold">Eligibility Check</h1>
          <p className="text-blue-200 text-sm mt-1">Discover government schemes tailored to your specific profile.</p>
        </div>
      </div>

      <GlassCard className="p-6 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClasses}>Age</label>
              <input type="number" name="age" value={formData.age} onChange={handleChange} className={formClasses} placeholder="35" required min="18" max="120" />
            </div>

            <div>
              <label className={labelClasses}>Gender</label>
              <select name="gender" value={formData.gender} onChange={handleChange} className={`${formClasses} [&>option]:text-black`} required>
                <option disabled value="Select Gender">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className={labelClasses}>State</label>
              <select name="state" value={formData.state} onChange={handleChange} className={`${formClasses} [&>option]:text-black`} required>
                {states.map(s => <option key={s} value={s} disabled={s === "Select State"}>{s}</option>)}
              </select>
            </div>

            <div>
              <label className={labelClasses}>Category</label>
              <select name="category" value={formData.category} onChange={handleChange} className={`${formClasses} [&>option]:text-black`} required>
                <option disabled value="Select Category">Select Category</option>
                <option value="General">General</option>
                <option value="OBC">OBC</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
              </select>
            </div>

            <div>
              <label className={labelClasses}>Occupation</label>
              <input type="text" name="occupation" value={formData.occupation} onChange={handleChange} className={formClasses} placeholder="e.g. Farmer, Student, Artisan" />
            </div>

            <div>
              <label className={labelClasses}>Annual Income (₹)</label>
              <input type="number" name="annualIncome" value={formData.annualIncome} onChange={handleChange} className={formClasses} placeholder="250000" />
            </div>

            <div>
              <label className={labelClasses}>Landholding (Hectares)</label>
              <input type="number" step="0.1" name="landholding" value={formData.landholding} onChange={handleChange} className={formClasses} placeholder="1.5" />
            </div>
          </div>

          <div className="pt-6 border-t border-white/10">
            <button 
              type="submit" 
              disabled={isLoading || formData.gender === 'Select Gender' || formData.state === 'Select State' || formData.category === 'Select Category'}
              className={`w-full text-lg py-4 rounded-xl font-bold transition-all shadow-lg flex justify-center items-center gap-2 ${
                isLoading || formData.gender === 'Select Gender' || formData.state === 'Select State' || formData.category === 'Select Category'
                  ? 'bg-white/10 text-white/50 cursor-not-allowed' 
                  : 'btn-primary shadow-[0_0_20px_rgba(255,107,53,0.4)]'
              }`}
            >
              {isLoading ? (
                <>
                   <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                   Analyzing Eligibility...
                </>
              ) : (
                <>
                  Check My Eligibility <SparklesIcon className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </form>
      </GlassCard>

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
               <span className="bg-success/20 text-success p-2 rounded-lg"><CheckCircleIcon className="w-6 h-6" /></span>
               AI Analysis Complete
             </h2>
             
             {/* Understanding */}
             <GlassCard className="p-6 border-l-4 border-l-blue">
               <h3 className="text-lg font-semibold text-blue-200 mb-2 flex items-center gap-2">
                 <AcademicCapIcon className="w-5 h-5" /> Profile Snapshot
               </h3>
               <p className="text-gray-200 leading-relaxed">{result.understanding}</p>
             </GlassCard>

             {/* Reasoning (Schemes Found) */}
             <GlassCard className="p-6 border-l-4 border-l-success">
               <h3 className="text-lg font-semibold text-green-300 mb-4 flex items-center gap-2">
                 <SparklesIcon className="w-5 h-5" /> Scheme Recommendations
               </h3>
               <div className="prose prose-invert max-w-none">
                 {/* The API returns Markdown usually, or structured text. Handling as raw text with whitespace for now */}
                 <pre className="whitespace-pre-wrap font-sans text-gray-200 bg-transparent p-0 m-0 border-none">{result.likely_reasoning}</pre>
               </div>
             </GlassCard>

             {/* Next Steps */}
             {result.next_steps && result.next_steps.length > 0 && (
               <GlassCard className="p-6">
                 <h3 className="text-lg font-semibold text-saffron mb-4 flex items-center gap-2">
                   <ChevronRightIcon className="w-5 h-5" /> Recommended Next Steps
                 </h3>
                 <ul className="space-y-3">
                   {result.next_steps.map((step, i) => (
                     <li key={i} className="flex gap-3 bg-white/5 p-3 rounded-lg border border-white/5">
                       <span className="bg-saffron/20 text-saffron w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-sm font-bold">{i + 1}</span>
                       <span className="text-gray-200">{step}</span>
                     </li>
                   ))}
                 </ul>
               </GlassCard>
             )}

             {/* Document Check */}
             {result.document_check && result.document_check.length > 0 && (
               <GlassCard className="p-6">
                 <h3 className="text-lg font-semibold text-purple-300 mb-4 flex items-center gap-2">
                   <DocumentTextIcon className="w-5 h-5" /> Required Documents
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                   {result.document_check.map((doc, i) => (
                     <div key={i} className="bg-black/20 px-4 py-3 rounded-lg border border-white/10 flex items-center gap-3">
                       <div className="w-2 h-2 rounded-full bg-purple-400"></div>
                       <span className="text-gray-300 text-sm">{doc}</span>
                     </div>
                   ))}
                 </div>
               </GlassCard>
             )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Eligibility;
