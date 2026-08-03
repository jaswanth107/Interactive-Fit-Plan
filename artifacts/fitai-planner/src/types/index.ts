export interface UserProfile {
  name: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  goal: string;
  duration: number;
  foodPreference: string;
  cuisine: string;
  mealsPerDay: number;
  sleepHours: number;
  waterGoal: number;
  stepGoal: number;
  experience: string;
  location: string;
  workoutMinutes: number;
  targetCalories: number;
}

export interface Food {
  id: string;
  name: string;
  category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  serving: string;
  prepTime: number;
  vegetarian: boolean;
  tags: string[];
  image: string;
}

export interface Workout {
  id: string;
  title: string;
  muscleGroup: string;
  equipment: string;
  sets: number;
  reps: number;
  rest: number;
  calories: number;
  difficulty: string;
  location: string;
  completed: boolean;
  image: string;
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  water: number;
  steps: number;
  workoutCalories: number;
  mood: string;
  meals: {
    id: string;
    foodId: string;
    category: string;
    consumedAt: string;
  }[];
}

export interface ProgressPoint {
  label: string;
  weight: number;
  calories: number;
  water: number;
  workout: number;
}
