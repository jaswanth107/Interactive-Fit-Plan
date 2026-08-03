import { useState, useEffect } from 'react';
import { mockFoods } from '../data/mock-data';

export function useFoods() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  
  const filteredFoods = mockFoods.filter(food => {
    if (category && food.category !== category) return false;
    if (search && !food.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return {
    foods: filteredFoods,
    search,
    setSearch,
    category,
    setCategory
  };
}
