import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { GlassCard } from '@/components/ui/glass-card';
import { useProfile } from '@/hooks/use-profile';
import { UserProfile } from '@/types';

const steps = [
  { id: 'basics', title: 'The Basics' },
  { id: 'body', title: 'Body Metrics' },
  { id: 'goals', title: 'Your Goals' },
  { id: 'diet', title: 'Dietary Preferences' },
  { id: 'lifestyle', title: 'Lifestyle & Routine' },
];

export default function Assessment() {
  const [, setLocation] = useLocation();
  const { saveProfile, defaultProfile } = useProfile();
  
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<UserProfile>(defaultProfile);

  const updateForm = (updates: Partial<UserProfile>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      saveProfile(formData);
      setLocation('/dashboard');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(prev => prev - 1);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">What should we call you?</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={e => updateForm({ name: e.target.value })}
                className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all text-lg"
                placeholder="Your name"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Age</label>
                <input 
                  type="number" 
                  value={formData.age}
                  onChange={e => updateForm({ age: Number(e.target.value) })}
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all text-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Gender</label>
                <select 
                  value={formData.gender}
                  onChange={e => updateForm({ gender: e.target.value })}
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all text-lg appearance-none"
                >
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Height (cm)</label>
              <input 
                type="number" 
                value={formData.height}
                onChange={e => updateForm({ height: Number(e.target.value) })}
                className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all text-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Current Weight (kg)</label>
              <input 
                type="number" 
                value={formData.weight}
                onChange={e => updateForm({ weight: Number(e.target.value) })}
                className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all text-lg"
              />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <label className="block text-sm font-medium mb-4">What is your primary goal?</label>
            <div className="grid grid-cols-1 gap-3">
              {['Weight Loss', 'Fat Loss', 'Maintain Weight', 'Muscle Gain', 'Weight Gain'].map(goal => (
                <button
                  key={goal}
                  onClick={() => updateForm({ goal })}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                    formData.goal === goal 
                      ? 'border-primary bg-primary/10 text-primary' 
                      : 'border-border bg-background hover:border-primary/50'
                  }`}
                >
                  <span className="font-medium text-lg">{goal}</span>
                  {formData.goal === goal && <CheckCircle2 className="w-5 h-5" />}
                </button>
              ))}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Food Preference</label>
              <div className="grid grid-cols-2 gap-3">
                {['Vegetarian', 'Vegan', 'Non Vegetarian', 'Eggetarian'].map(pref => (
                  <button
                    key={pref}
                    onClick={() => updateForm({ foodPreference: pref })}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      formData.foodPreference === pref 
                        ? 'border-primary bg-primary/10 text-primary font-medium' 
                        : 'border-border bg-background hover:border-primary/50'
                    }`}
                  >
                    {pref}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Meals per Day</label>
              <div className="flex gap-2">
                {[3, 4, 5, 6].map(num => (
                  <button
                    key={num}
                    onClick={() => updateForm({ mealsPerDay: num })}
                    className={`flex-1 py-3 rounded-xl border text-center transition-all ${
                      formData.mealsPerDay === num 
                        ? 'border-primary bg-primary/10 text-primary font-bold' 
                        : 'border-border bg-background hover:border-primary/50'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Workout Experience</label>
              <div className="grid grid-cols-3 gap-2">
                {['Beginner', 'Intermediate', 'Advanced'].map(exp => (
                  <button
                    key={exp}
                    onClick={() => updateForm({ experience: exp })}
                    className={`py-3 px-2 rounded-xl border text-center text-sm transition-all ${
                      formData.experience === exp 
                        ? 'border-primary bg-primary/10 text-primary font-medium' 
                        : 'border-border bg-background'
                    }`}
                  >
                    {exp}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Workout Location</label>
              <div className="flex gap-3">
                {['Home', 'Gym'].map(loc => (
                  <button
                    key={loc}
                    onClick={() => updateForm({ location: loc })}
                    className={`flex-1 py-3 rounded-xl border text-center transition-all ${
                      formData.location === loc 
                        ? 'border-primary bg-primary/10 text-primary font-medium' 
                        : 'border-border bg-background'
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-background p-4 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-1 bg-muted">
        <motion.div 
          className="h-full bg-gradient-to-r from-primary to-secondary"
          initial={{ width: 0 }}
          animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <GlassCard className="w-full max-w-xl p-8 md:p-10 shadow-2xl relative z-10" intensity="high">
        <div className="mb-8">
          <p className="text-primary font-medium mb-2 text-sm uppercase tracking-wider">Step {currentStep + 1} of {steps.length}</p>
          <h2 className="text-3xl font-bold">{steps[currentStep].title}</h2>
        </div>

        <div className="min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-between pt-6 border-t border-border">
          <button 
            onClick={handleBack}
            className={`flex items-center gap-2 px-4 py-2 font-medium transition-colors ${
              currentStep === 0 ? 'text-transparent pointer-events-none' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          
          <button 
            onClick={handleNext}
            disabled={currentStep === 0 && !formData.name}
            className="flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
          >
            {currentStep === steps.length - 1 ? 'Build My Plan' : 'Continue'}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </GlassCard>
    </div>
  );
}
