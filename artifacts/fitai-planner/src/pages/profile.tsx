import React from 'react';
import { useProfile } from '@/hooks/use-profile';
import { GlassCard } from '@/components/ui/glass-card';
import { User, Target, Activity, Settings, LogOut, ChevronRight } from 'lucide-react';
import { useLocation } from 'wouter';

export default function Profile() {
  const { profile, clearProfile } = useProfile();
  const [, setLocation] = useLocation();

  if (!profile) return null;

  const handleLogout = () => {
    clearProfile();
    setLocation('/');
  };

  return (
    <div className="p-6 md:p-8 max-w-3xl mx-auto min-h-screen space-y-6">
      <header className="flex items-center gap-4 mb-8">
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-3xl shadow-lg">
          {profile.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="text-3xl font-bold">{profile.name}</h1>
          <p className="text-muted-foreground text-lg">{profile.goal} • {profile.experience}</p>
        </div>
      </header>

      <GlassCard className="p-1">
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border/50">
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4 text-primary">
              <User className="w-5 h-5" />
              <h3 className="font-bold text-lg text-foreground">Body Metrics</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Age</span>
                <span className="font-medium">{profile.age} years</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Height</span>
                <span className="font-medium">{profile.height} cm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Weight</span>
                <span className="font-medium">{profile.weight} kg</span>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4 text-secondary">
              <Target className="w-5 h-5" />
              <h3 className="font-bold text-lg text-foreground">Daily Targets</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Calories</span>
                <span className="font-medium">{profile.targetCalories} kcal</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Water</span>
                <span className="font-medium">{profile.waterGoal} ml</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Steps</span>
                <span className="font-medium">{profile.stepGoal}</span>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="space-y-3 mt-8">
        <h3 className="font-bold text-lg mb-4 px-2">Settings</h3>
        
        {[
          { icon: Activity, label: 'Preferences & Diet', action: () => setLocation('/assessment') },
          { icon: Settings, label: 'App Settings', action: () => {} },
        ].map((item, i) => (
          <button 
            key={i} 
            onClick={item.action}
            className="w-full flex items-center justify-between p-4 bg-card border border-border/50 rounded-2xl hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                <item.icon className="w-5 h-5 text-foreground" />
              </div>
              <span className="font-medium">{item.label}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        ))}

        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-4 p-4 mt-8 rounded-2xl text-destructive hover:bg-destructive/10 transition-colors"
        >
          <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
            <LogOut className="w-5 h-5" />
          </div>
          <span className="font-medium">Sign Out / Reset Profile</span>
        </button>
      </div>
    </div>
  );
}
