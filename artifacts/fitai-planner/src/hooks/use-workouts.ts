import { useLocalStorage } from './use-local-storage';
import { mockWorkouts } from '../data/mock-data';

export function useWorkouts() {
  const [completedWorkouts, setCompletedWorkouts] = useLocalStorage<string[]>('fitai_completed_workouts', []);

  const toggleWorkout = (id: string) => {
    setCompletedWorkouts(prev => 
      prev.includes(id) ? prev.filter(wId => wId !== id) : [...prev, id]
    );
  };
  
  const workouts = mockWorkouts.map(w => ({
    ...w,
    completed: completedWorkouts.includes(w.id)
  }));

  return {
    workouts,
    toggleWorkout
  };
}
