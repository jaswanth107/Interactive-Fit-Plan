import React from 'react';
import { useWorkouts } from '@/hooks/use-workouts';
import { useDailyLog } from '@/hooks/use-daily-log';
import { GlassCard } from '@/components/ui/glass-card';
import { Play, CheckCircle, Dumbbell, Timer, Flame, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Workouts() {
  const { workouts, toggleWorkout } = useWorkouts();
  const { completeWorkout } = useDailyLog();

  const handleComplete = (id: string, calories: number, isCompleted: boolean) => {
    toggleWorkout(id);
    if (!isCompleted) {
      completeWorkout(calories);
    }
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto min-h-screen">
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Your Training Plan</h1>
        <p className="text-muted-foreground text-lg">AI-generated workouts based on your goals and available time.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {workouts.map((workout, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            key={workout.id}
          >
            <GlassCard className={`flex flex-col md:flex-row overflow-hidden border ${workout.completed ? 'border-accent/50 bg-accent/5' : 'border-border/50'}`}>
              <div className="h-48 md:h-auto md:w-2/5 relative">
                <img src={workout.image} alt={workout.title} className="w-full h-full object-cover" />
                {workout.completed && (
                  <div className="absolute inset-0 bg-accent/20 flex items-center justify-center backdrop-blur-[2px]">
                    <div className="bg-accent text-white p-3 rounded-full shadow-lg">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                  </div>
                )}
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-xl">{workout.title}</h3>
                  <span className="px-2 py-1 bg-secondary/10 text-secondary text-xs font-bold uppercase rounded-md">
                    {workout.difficulty}
                  </span>
                </div>
                
                <p className="text-muted-foreground text-sm font-medium mb-4">{workout.muscleGroup}</p>

                <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm mb-6">
                  <div className="flex items-center text-muted-foreground">
                    <Timer className="w-4 h-4 mr-2 text-primary" />
                    {workout.sets * workout.reps * (workout.rest / 60) + 15} mins
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <Flame className="w-4 h-4 mr-2 text-primary" />
                    {workout.calories} kcal
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <Dumbbell className="w-4 h-4 mr-2 text-primary" />
                    {workout.equipment}
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <MapPin className="w-4 h-4 mr-2 text-primary" />
                    {workout.location}
                  </div>
                </div>

                <div className="mt-auto flex gap-3">
                  <button 
                    onClick={() => handleComplete(workout.id, workout.calories, workout.completed)}
                    className={`flex-1 py-3 rounded-xl font-bold flex items-center justify-center transition-all ${
                      workout.completed 
                        ? 'bg-muted text-foreground hover:bg-muted/80' 
                        : 'bg-primary text-white shadow-lg shadow-primary/30 hover:-translate-y-1'
                    }`}
                  >
                    {workout.completed ? 'Mark Incomplete' : 'Complete Workout'}
                  </button>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
