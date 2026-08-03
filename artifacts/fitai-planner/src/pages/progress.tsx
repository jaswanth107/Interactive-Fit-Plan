import React from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { mockProgress } from '@/data/mock-data';
import { Activity, Flame, Droplet, Weight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Progress() {
  const maxCalories = Math.max(...mockProgress.map(p => p.calories));
  const maxWeight = Math.max(...mockProgress.map(p => p.weight));
  const minWeight = Math.min(...mockProgress.map(p => p.weight)) - 1;

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8 min-h-screen">
      <header>
        <h1 className="text-3xl font-bold mb-2">Your Progress</h1>
        <p className="text-muted-foreground text-lg">See how far you've come over the past week.</p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Weight Lost', value: '0.7 kg', icon: Weight, color: 'text-primary', bg: 'bg-primary/10' },
          { label: 'Avg Calories', value: '2,135', icon: Flame, color: 'text-secondary', bg: 'bg-secondary/10' },
          { label: 'Avg Water', value: '2.8 L', icon: Droplet, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Workouts', value: '4', icon: Activity, color: 'text-accent', bg: 'bg-accent/10' },
        ].map((stat, i) => (
          <GlassCard key={i} className="p-5 flex flex-col items-center justify-center text-center">
            <div className={`w-12 h-12 rounded-full ${stat.bg} ${stat.color} flex items-center justify-center mb-3`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-2xl font-bold mb-1">{stat.value}</p>
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</p>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <GlassCard className="p-6">
          <h3 className="font-bold text-lg mb-6">Calorie Intake</h3>
          <div className="h-64 flex items-end justify-between gap-2">
            {mockProgress.map((day, i) => {
              const height = (day.calories / maxCalories) * 100;
              return (
                <div key={day.label} className="flex flex-col items-center flex-1 group">
                  <div className="w-full relative flex items-end justify-center h-full pb-2">
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                      className="w-full max-w-[40px] bg-gradient-to-t from-primary/50 to-primary rounded-t-lg group-hover:opacity-80 transition-opacity"
                    >
                      <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-background shadow p-1 rounded">
                        {day.calories}
                      </span>
                    </motion.div>
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">{day.label}</span>
                </div>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="font-bold text-lg mb-6">Weight Trend</h3>
          <div className="h-64 relative">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
              {mockProgress.map((day, i) => {
                const x = (i / (mockProgress.length - 1)) * 100;
                const y = 100 - ((day.weight - minWeight) / (maxWeight - minWeight)) * 100;
                
                if (i === 0) return null;
                const prev = mockProgress[i - 1];
                const prevX = ((i - 1) / (mockProgress.length - 1)) * 100;
                const prevY = 100 - ((prev.weight - minWeight) / (maxWeight - minWeight)) * 100;

                return (
                  <motion.g key={day.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }}>
                    <line 
                      x1={prevX} y1={prevY} 
                      x2={x} y2={y} 
                      stroke="var(--color-secondary)" 
                      strokeWidth="3" 
                      strokeLinecap="round" 
                    />
                    <circle cx={x} cy={y} r="3" fill="var(--color-background)" stroke="var(--color-secondary)" strokeWidth="2" />
                  </motion.g>
                );
              })}
              {/* First dot */}
              <circle 
                cx="0" 
                cy={100 - ((mockProgress[0].weight - minWeight) / (maxWeight - minWeight)) * 100} 
                r="3" fill="var(--color-background)" stroke="var(--color-secondary)" strokeWidth="2" 
              />
            </svg>
            <div className="absolute inset-0 flex justify-between items-end pb-[-20px]">
              {mockProgress.map(day => (
                <span key={day.label} className="text-xs font-medium text-muted-foreground mt-4 translate-y-6">
                  {day.label}
                </span>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
