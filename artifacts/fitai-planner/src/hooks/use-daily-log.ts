import { useLocalStorage } from './use-local-storage';
import { DailyLog } from '../types';

const getTodayString = () => new Date().toISOString().split('T')[0];

const defaultLog: DailyLog = {
  date: getTodayString(),
  calories: 0,
  protein: 0,
  carbs: 0,
  fat: 0,
  fiber: 0,
  water: 0,
  steps: 0,
  workoutCalories: 0,
  mood: 'Good',
  meals: []
};

export function useDailyLog() {
  const [logs, setLogs] = useLocalStorage<Record<string, DailyLog>>('fitai_logs', {});
  const today = getTodayString();
  
  const todayLog = logs[today] || { ...defaultLog, date: today };

  const updateToday = (updates: Partial<DailyLog>) => {
    setLogs(prev => ({
      ...prev,
      [today]: {
        ...(prev[today] || { ...defaultLog, date: today }),
        ...updates
      }
    }));
  };

  const addWater = (amount: number) => {
    updateToday({ water: todayLog.water + amount });
  };

  const addSteps = (amount: number) => {
    updateToday({ steps: todayLog.steps + amount });
  };
  
  const addMeal = (mealId: string, foodId: string, category: string, macros: {calories: number, protein: number, carbs: number, fat: number, fiber: number}) => {
    const newMeal = { id: mealId, foodId, category, consumedAt: new Date().toISOString() };
    updateToday({
      meals: [...todayLog.meals, newMeal],
      calories: todayLog.calories + macros.calories,
      protein: todayLog.protein + macros.protein,
      carbs: todayLog.carbs + macros.carbs,
      fat: todayLog.fat + macros.fat,
      fiber: todayLog.fiber + macros.fiber,
    });
  };

  const completeWorkout = (caloriesBurned: number) => {
    updateToday({ workoutCalories: todayLog.workoutCalories + caloriesBurned });
  };

  return { 
    todayLog, 
    updateToday, 
    addWater, 
    addSteps, 
    addMeal,
    completeWorkout,
    logs 
  };
}
