import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCircleIcon, CheckCircleIcon } from '@heroicons/react/24/solid';
import GlassCard from '../components/GlassCard';

const Profile = () => {
  const navigate = useNavigate();
  const [isSaved, setIsSaved] = useState(false);
  const [profile, setProfile] = useState({
    fullName: '',
    age: '',
    gender: 'Select Gender',
    state: 'Select State',
    district: '',
    occupation: '',
    annualIncome: '',
    landholding: '',
    category: 'Select Category',
    phone: ''
  });

  const states = [
    "Select State", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", 
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", 
    "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", 
    "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", 
    "Uttar Pradesh", "Uttarakhand", "West Bengal"
  ];

  useEffect(() => {
    const savedProfile = localStorage.getItem('schemeSaarthiProfile');
    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile));
      } catch (e) {
        console.error("Failed to parse saved profile");
      }
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
    setIsSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem('schemeSaarthiProfile', JSON.stringify(profile));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleCheckEligibility = () => {
    // Navigate to eligibility page, passing the saved flag or trigger it directly
    // For now we just route to /eligibility since that page will also read from localStorage
    navigate('/eligibility');
  };

  const formClasses = "w-full bg-black/20 border border-white/20 text-white placeholder-gray-400 px-4 py-3 rounded-xl focus:outline-none focus:border-saffron focus:ring-1 focus:ring-saffron transition-all appearance-none";
  const labelClasses = "block text-sm font-medium text-gray-300 mb-1 ml-1";

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 animate-in fade-in duration-500">
      <div className="flex items-center gap-4 mb-8">
        <UserCircleIcon className="w-12 h-12 text-saffron" />
        <div>
          <h1 className="text-3xl font-bold">Your Profile</h1>
          <p className="text-blue-200 text-sm mt-1">
            Save your details to quickly check eligibility for schemes.
            <br className="md:hidden" /> <span className="text-xs opacity-75">🔒 Your data is stored locally on this device.</span>
          </p>
        </div>
      </div>

      <GlassCard className="p-6 md:p-8">
        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Full Name */}
            <div>
              <label className={labelClasses}>Full Name</label>
              <input type="text" name="fullName" value={profile.fullName} onChange={handleChange} className={formClasses} placeholder="Rahul Sharma" required />
            </div>

            {/* Phone Number */}
            <div>
              <label className={labelClasses}>Phone Number</label>
              <input type="tel" name="phone" value={profile.phone} onChange={handleChange} className={formClasses} placeholder="+91 98XXX XXXXX" />
            </div>

            {/* Age */}
            <div>
              <label className={labelClasses}>Age</label>
              <input type="number" name="age" value={profile.age} onChange={handleChange} className={formClasses} placeholder="35" required min="18" max="120" />
            </div>

            {/* Gender */}
            <div>
              <label className={labelClasses}>Gender</label>
              <select name="gender" value={profile.gender} onChange={handleChange} className={`${formClasses} [&>option]:text-black`}>
                <option disabled>Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* State */}
            <div>
              <label className={labelClasses}>State</label>
              <select name="state" value={profile.state} onChange={handleChange} className={`${formClasses} [&>option]:text-black`}>
                {states.map(s => <option key={s} value={s} disabled={s === "Select State"}>{s}</option>)}
              </select>
            </div>

            {/* District */}
            <div>
              <label className={labelClasses}>District</label>
              <input type="text" name="district" value={profile.district} onChange={handleChange} className={formClasses} placeholder="e.g. Pune" />
            </div>

            {/* Occupation */}
            <div>
              <label className={labelClasses}>Occupation</label>
              <input type="text" name="occupation" value={profile.occupation} onChange={handleChange} className={formClasses} placeholder="e.g. Farmer, Student, Artisan" />
            </div>

            {/* Annual Income */}
            <div>
              <label className={labelClasses}>Annual Income (₹)</label>
              <input type="number" name="annualIncome" value={profile.annualIncome} onChange={handleChange} className={formClasses} placeholder="250000" />
            </div>

            {/* Category */}
            <div>
              <label className={labelClasses}>Category</label>
              <select name="category" value={profile.category} onChange={handleChange} className={`${formClasses} [&>option]:text-black`}>
                <option disabled>Select Category</option>
                <option value="General">General</option>
                <option value="OBC">OBC</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
              </select>
            </div>

            {/* Landholding */}
            <div>
              <label className={labelClasses}>Landholding (Hectares)</label>
              <input type="number" step="0.1" name="landholding" value={profile.landholding} onChange={handleChange} className={formClasses} placeholder="1.5" />
            </div>

          </div>

          {/* Action Buttons */}
          <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row gap-4 items-center justify-between">
            <button type="submit" className="w-full md:w-auto bg-blue text-white font-semibold py-3 px-8 rounded-xl hover:bg-blue-600 transition-colors shadow-lg flex justify-center items-center gap-2">
              Save Profile
              {isSaved && <CheckCircleIcon className="w-5 h-5 text-green-400" />}
            </button>

            <button type="button" onClick={handleCheckEligibility} className="w-full md:w-auto bg-saffron text-white font-semibold py-3 px-8 rounded-xl hover:bg-orange-600 transition-colors shadow-lg">
              Check Eligibility Using My Profile
            </button>
          </div>
        </form>
      </GlassCard>
    </div>
  );
};

export default Profile;
