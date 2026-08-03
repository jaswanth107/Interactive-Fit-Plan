import React from 'react';
import { useProfile } from '@/hooks/use-profile';
import { useDailyLog } from '@/hooks/use-daily-log';
import { GlassCard } from '@/components/ui/glass-card';
import { ProgressRing } from '@/components/ui/progress-ring';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { Link } from 'wouter';
import { Droplet, Footprints, Flame, ChevronRight, Activity, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { profile } = useProfile();
  const { todayLog, addWater, addSteps } = useDailyLog();

  if (!profile) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh]">
        <p className="text-xl text-muted-foreground mb-4">You haven't set up your profile yet.</p>
        <Link href="/assessment">
          <button className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium">
            Complete Assessment
          </button>
        </Link>
      </div>
    );
  }

  const targetCalories = profile.targetCalories;
  const calProgress = Math.min((todayLog.calories / targetCalories) * 100, 100);
  const remainingCals = Math.max(targetCalories - todayLog.calories, 0);

  const waterProgress = Math.min((todayLog.water / profile.waterGoal) * 100, 100);
  const stepsProgress = Math.min((todayLog.steps / profile.stepGoal) * 100, 100);

  const macros = [
    { label: 'Protein', current: todayLog.protein, target: Math.round((targetCalories * 0.3) / 4), color: 'var(--chart-1)' },
    { label: 'Carbs', current: todayLog.carbs, target: Math.round((targetCalories * 0.4) / 4), color: 'var(--chart-2)' },
    { label: 'Fat', current: todayLog.fat, target: Math.round((targetCalories * 0.3) / 9), color: 'var(--chart-3)' },
  ];

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-bold mb-2">Good morning, <span className="text-gradient">{profile.name}</span>!</h1>
        <p className="text-muted-foreground text-lg">Here's your summary for today.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Calorie Ring */}
        <GlassCard className="lg:col-span-1 p-8 flex flex-col items-center justify-center text-center">
          <h3 className="font-semibold text-muted-foreground mb-6">Calories</h3>
          <ProgressRing progress={calProgress} size={200} strokeWidth={16}>
            <div className="flex flex-col items-center">
              <AnimatedCounter value={remainingCals} className="text-4xl font-bold text-foreground" />
              <span className="text-sm text-muted-foreground mt-1">Remaining</span>
            </div>
          </ProgressRing>
          <div className="w-full flex justify-between mt-8 px-4">
            <div className="text-left">
              <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Consumed</p>
              <p className="text-xl font-semibold"><AnimatedCounter value={todayLog.calories} /></p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Burned</p>
              <p className="text-xl font-semibold text-primary"><AnimatedCounter value={todayLog.workoutCalories} /></p>
            </div>
          </div>
        </GlassCard>

        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Macros */}
          <GlassCard className="p-6 sm:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg">Macros</h3>
              <Link href="/meals">
                <span className="text-sm text-primary font-medium flex items-center hover:underline cursor-pointer">
                  Log Meal <ChevronRight className="w-4 h-4 ml-1" />
                </span>
              </Link>
            </div>
            <div className="space-y-6">
              {macros.map(m => {
                const pct = Math.min((m.current / m.target) * 100, 100);
                return (
                  <div key={m.label}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium">{m.label}</span>
                      <span className="text-muted-foreground">{m.current}g / {m.target}g</span>
                    </div>
                    <div className="h-3 w-full bg-muted rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full rounded-full" 
                        style={{ backgroundColor: `hsl(${m.color})` }}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 1, delay: 0.2 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          {/* Water */}
          <GlassCard className="p-6 flex flex-col justify-between" interactive>
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center">
                <Droplet className="w-5 h-5" />
              </div>
              <button 
                onClick={() => addWater(250)}
                className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div>
              <p className="text-3xl font-bold mb-1"><AnimatedCounter value={todayLog.water} suffix="ml" /></p>
              <p className="text-sm text-muted-foreground mb-4">Goal: {profile.waterGoal}ml</p>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <motion.div className="h-full bg-blue-500 rounded-full" initial={{ width: 0 }} animate={{ width: `${waterProgress}%` }} />
              </div>
            </div>
          </GlassCard>

          {/* Steps */}
          <GlassCard className="p-6 flex flex-col justify-between" interactive>
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center">
                <Footprints className="w-5 h-5" />
              </div>
              <button 
                onClick={() => addSteps(500)}
                className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div>
              <p className="text-3xl font-bold mb-1"><AnimatedCounter value={todayLog.steps} /></p>
              <p className="text-sm text-muted-foreground mb-4">Goal: {profile.stepGoal}</p>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <motion.div className="h-full bg-accent rounded-full" initial={{ width: 0 }} animate={{ width: `${stepsProgress}%` }} />
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Next Workout */}
        <GlassCard className="p-6 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
            <Activity className="w-10 h-10" />
          </div>
          <div className="text-center sm:text-left flex-1">
            <p className="text-sm text-primary font-bold tracking-wider uppercase mb-1">Up Next</p>
            <h3 className="text-xl font-bold mb-2">HIIT Full Body Blast</h3>
            <p className="text-muted-foreground text-sm">30 mins • 350 kcal</p>
          </div>
          <Link href="/workouts">
            <button className="px-5 py-2.5 bg-foreground text-background rounded-xl font-medium shrink-0 hover:scale-105 transition-transform">
              Start
            </button>
          </Link>
        </GlassCard>

        {/* Health Score */}
        <GlassCard className="p-6 flex items-center gap-6 bg-gradient-to-br from-card to-primary/5">
          <div className="relative w-20 h-20 shrink-0">
            <ProgressRing progress={85} size={80} strokeWidth={8} color="var(--primary)">
              <span className="font-bold text-xl">85</span>
            </ProgressRing>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-1">Health Score</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              You're doing excellent! Keep up the water intake to reach 90.
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
