import { UserProfile } from '../types';
import { useLocalStorage } from './use-local-storage';

const defaultProfile: UserProfile = {
  name: '',
  age: 25,
  gender: 'Other',
  height: 170,
  weight: 70,
  goal: 'Maintain Weight',
  duration: 30,
  foodPreference: 'Mixed',
  cuisine: 'Mixed',
  mealsPerDay: 3,
  sleepHours: 8,
  waterGoal: 3000,
  stepGoal: 10000,
  experience: 'Beginner',
  location: 'Home',
  workoutMinutes: 30,
  targetCalories: 2000,
};

export function useProfile() {
  const [profile, setProfile] = useLocalStorage<UserProfile | null>('fitai_profile', null);
  
  const saveProfile = (newProfile: UserProfile) => {
    // Basic calculation for target calories
    let bmr = 10 * newProfile.weight + 6.25 * newProfile.height - 5 * newProfile.age;
    bmr = newProfile.gender === 'Male' ? bmr + 5 : bmr - 161;
    
    let multiplier = 1.2;
    if (newProfile.experience === 'Intermediate') multiplier = 1.55;
    if (newProfile.experience === 'Advanced') multiplier = 1.725;
    
    let target = Math.round(bmr * multiplier);
    
    if (newProfile.goal === 'Weight Loss' || newProfile.goal === 'Fat Loss') target -= 500;
    if (newProfile.goal === 'Weight Gain' || newProfile.goal === 'Muscle Gain') target += 500;
    
    setProfile({ ...newProfile, targetCalories: target });
  };
  
  const clearProfile = () => setProfile(null);

  return { profile, saveProfile, clearProfile, defaultProfile };
}
