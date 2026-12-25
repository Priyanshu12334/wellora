import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, LogOut, User, Target, RotateCcw, Mail, Globe, Code, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { FaGlobe } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const Settings = () => {
 const { user, logout, updateUser } = useAuth();
 const { clearCache } = useData();
 
 const handleLogout = () => {
   clearCache();
   logout();
 };

 const [formData, setFormData] = useState({
   name: user?.name || '',
   email: user?.email || '',
   // Water goal — display value + unit (populated from DB on mount)
   waterGoalDisplay: '',
   waterGoalUnit: 'ml',
   // Sleep goal (populated from DB on mount)
   dailySleepGoal: '',
 });
 const [loading, setLoading] = useState(false);
 const [profileLoaded, setProfileLoaded] = useState(false);

 useEffect(() => {
   // Fetch current profile to get saved goals
   const fetchProfile = async () => {
     try {
       const res = await api.get('/auth/me');
       const d = res.data;

       // Determine display value + unit from saved data
       // Prefer waterGoalUnit/waterGoalDisplay if saved, otherwise derive from waterGoal in ml
       const savedUnit = d.waterGoalUnit || 'ml';
       let savedDisplay;
       if (d.waterGoalDisplay !== undefined && d.waterGoalDisplay !== null) {
         savedDisplay = d.waterGoalDisplay;
       } else {
         // Legacy: only ml value stored — show as-is in ml
         savedDisplay = d.waterGoal || d.dailyWaterGoal || 2000;
       }

       // Sleep goal: use saved value; fallback to 8 only if truly no value
       const savedSleep = d.sleepGoal ?? d.dailySleepGoal ?? 8;

       setFormData({
         name: d.name,
         email: d.email,
         waterGoalDisplay: savedDisplay,
         waterGoalUnit: savedUnit,
         dailySleepGoal: savedSleep,
       });
       setProfileLoaded(true);
     } catch (error) {
       console.error('Failed to load profile', error);
     }
   };
   fetchProfile();
 }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Normalize to ml for backend storage
      const displayVal = Number(formData.waterGoalDisplay);
      const waterGoalInMl = formData.waterGoalUnit === 'L' ? displayVal * 1000 : displayVal;

      const payload = {
        name: formData.name,
        email: formData.email,
        dailyWaterGoal: waterGoalInMl,       // normalized ml value
        waterGoalUnit: formData.waterGoalUnit, // "L" or "ml"
        waterGoalDisplay: displayVal,         // raw display value
        dailySleepGoal: Number(formData.dailySleepGoal),
      };

      const res = await api.put('/user/settings', payload);
      // Sync AuthContext + localStorage so Dashboard/header updates instantly
      updateUser({
        name: res.data.name || formData.name,
        email: res.data.email || formData.email,
      });
      clearCache();
      toast.success('Settings updated successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update settings');
    } finally {
      setLoading(false);
    }
  };

  const resetAnalytics = async (type) => {
    if (!window.confirm(`Are you sure you want to reset ${type} analytics? This cannot be undone.`)) return;
    try {
      if (type === 'all' || type === 'hydration') await api.delete('/hydration/clear');
      if (type === 'all' || type === 'sleep') await api.delete('/sleep/clear');
      if (type === 'all' || type === 'mood') await api.delete('/mood/clear');
      toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} analytics reset successfully`);
    } catch (error) {
      toast.error(`Failed to reset ${type} analytics`);
    }
  };

 return (
 <div className="space-y-6 max-w-2xl mx-auto w-full pb-8">
 <h2 className="text-lg sm:text-2xl font-bold flex items-center gap-2"><SettingsIcon className="text-text-secondary h-5 w-5 sm:h-6 sm:w-6"/> Settings</h2>
 
 <div className="glass-card overflow-hidden">
 <form onSubmit={handleSave} className="p-6 space-y-6 border-b border-border-color">
 <div>
 <h3 className="text-lg font-bold flex items-center gap-2 mb-4 border-b border-border-color pb-2"><User className="w-5 h-5 text-sky-600" /> Account Profile</h3>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 <div>
 <label className="block text-sm font-medium mb-1">Name</label>
 <input type="text" className="input-field" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
 </div>
 <div>
 <label className="block text-sm font-medium mb-1">Email</label>
 <input type="email" className="input-field" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
 </div>
 </div>
 </div>

 <div>
 <h3 className="text-lg font-bold flex items-center gap-2 mb-4 border-b border-border-color pb-2"><Target className="w-5 h-5 text-emerald-500" /> Daily Goals</h3>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 <div>
   <label className="block text-sm font-medium mb-1">Water Goal</label>
   <div className="flex items-center gap-2">
     <input
       type="number"
       className="input-field flex-1"
        step={formData.waterGoalUnit === 'L' ? 0.1 : 1}
        min={formData.waterGoalUnit === 'L' ? 0.1 : 1}
       value={formData.waterGoalDisplay}
       onChange={(e) => setFormData({...formData, waterGoalDisplay: e.target.value})}
       required
     />
     <select
       className="input-field w-24 shrink-0"
       value={formData.waterGoalUnit}
       onChange={(e) => {
         const newUnit = e.target.value;
         const currentDisplay = Number(formData.waterGoalDisplay);
         // Convert display value when switching units
         let newDisplay = currentDisplay;
         if (newUnit === 'L' && formData.waterGoalUnit === 'ml') {
           newDisplay = parseFloat((currentDisplay / 1000).toFixed(2));
         } else if (newUnit === 'ml' && formData.waterGoalUnit === 'L') {
           newDisplay = Math.round(currentDisplay * 1000);
         }
         setFormData({...formData, waterGoalUnit: newUnit, waterGoalDisplay: newDisplay});
       }}
     >
       <option value="L">L</option>
       <option value="ml">ml</option>
     </select>
   </div>
 </div>
 <div>
 <label className="block text-sm font-medium mb-1">Sleep Goal (hours)</label>
 <input type="number" step="0.5" className="input-field" value={formData.dailySleepGoal} onChange={(e) => setFormData({...formData, dailySleepGoal: e.target.value})} required />
 </div>
 </div>
 </div>

 <div className="pt-2 flex justify-end">
 <button type="submit" disabled={loading || !profileLoaded} className="btn-sky w-auto px-8">
 {loading ? 'Saving...' : 'Save Changes'}
 </button>
 </div>
 </form>

  <div className="p-6 border-b border-border-color">
    <h3 className="text-lg font-bold flex items-center gap-2 mb-4"><RotateCcw className="w-5 h-5 text-orange-500" /> Analytics Reset</h3>
    <p className="text-sm text-text-secondary mb-4">Permanently clear your historical data for specific modules.</p>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <button onClick={() => resetAnalytics('hydration')} className="p-3 border border-border-color rounded-xl text-sm font-medium hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer">
        Reset Hydration
      </button>
      <button onClick={() => resetAnalytics('sleep')} className="p-3 border border-border-color rounded-xl text-sm font-medium hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer">
        Reset Sleep
      </button>
      <button onClick={() => resetAnalytics('mood')} className="p-3 border border-border-color rounded-xl text-sm font-medium hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer">
        Reset Mood
      </button>
      <button onClick={() => resetAnalytics('all')} className="py-3 px-2 bg-red-400 text-white rounded-xl text-[14px] font-medium hover:bg-red-500 transition-colors cursor-pointer whitespace-nowrap">
        Reset All Analytics
      </button>
    </div>
  </div>
  <div className="p-6 border-b border-border-color">
    <h3 className="text-lg font-bold flex items-center gap-2 mb-4"><Mail className="w-5 h-5 text-indigo-500" /> Contact Us</h3>
    <p className="text-sm text-text-secondary mb-4">For feedback, feature requests, collaboration opportunities, or technical support, feel free to get in touch.</p>
    
    <div className="bg-surface rounded-xl p-5 border border-border-color space-y-5">
      <div>
        <h4 className="text-sm font-semibold text-text-secondary mb-1">Developer</h4>
        <p className="font-medium text-lg">Priyanshu Suyal</p>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-3">
        <a href="mailto:suyalpriyanshu2@gmail.com" className="flex items-center justify-center gap-2 p-2.5 rounded-xl hover:bg-background transition-colors border border-border-color shadow-sm text-sm font-medium flex-1">
          <Mail style={{ width: 18, height: 18, flexShrink: 0 }} className="text-sky-500" />
          Email
        </a>
        
        <a href="https://www.linkedin.com/in/priyanshu-suyal-5732b224a/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 p-2.5 rounded-xl hover:bg-background transition-colors border border-border-color shadow-sm text-sm font-medium flex-1">
          <svg style={{ width: 18, height: 18, flexShrink: 0 }} className="text-[#0A66C2] fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
          </svg>
          LinkedIn
        </a>
        
        <a href="https://github.com/Priyanshu12334" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 p-2.5 rounded-xl hover:bg-background transition-colors border border-border-color shadow-sm text-sm font-medium flex-1">
          <FaGithub size={18} style={{ color: "#181717", flexShrink: 0 }} className="dark:text-white" />
          GitHub
        </a>
        
        <a href="https://portfolio-ten-blond-87.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 p-2.5 rounded-xl hover:bg-background transition-colors border border-border-color shadow-sm text-sm font-medium flex-1">
          <FaGlobe size={18} style={{ color: "#2563EB", flexShrink: 0 }} />
          Portfolio
        </a>
      </div>
      
      <div className="pt-4 mt-4 border-t border-border-color">
        <p className="text-sm text-center text-text-secondary font-medium">&copy; 2026 AI Health Companion. All Rights Reserved.</p>
      </div>
    </div>
  </div>
<div className="p-6">
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
    <div className="min-w-0">
      <h3 className="text-lg font-bold text-red-600 dark:text-red-400 mb-2">Danger Zone</h3>
      <p className="text-sm text-red-500/80">Logging out will end your current session.</p>
    </div>
    <button onClick={handleLogout} className="self-start sm:self-auto flex items-center justify-center gap-2 px-4 py-2 bg-red-400 hover:bg-red-500 text-white rounded-xl transition-colors font-medium cursor-pointer whitespace-nowrap">
    <LogOut className="w-4 h-4" /> Log Out
    </button>
  </div>
</div>
 </div>
 </div>
 );
};

export default Settings;
