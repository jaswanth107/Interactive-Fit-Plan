import React, { useState } from 'react';
import { useFoods } from '@/hooks/use-foods';
import { useDailyLog } from '@/hooks/use-daily-log';
import { GlassCard } from '@/components/ui/glass-card';
import { Search, Plus, Filter, Flame, Info, Check, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Meals() {
  const { foods, search, setSearch, category, setCategory } = useFoods();
  const { addMeal, todayLog } = useDailyLog();
  
  const [selectedFood, setSelectedFood] = useState<string | null>(null);

  const handleAddMeal = (food: any) => {
    addMeal(
      Math.random().toString(36).substr(2, 9),
      food.id,
      food.category,
      { calories: food.calories, protein: food.protein, carbs: food.carbs, fat: food.fat, fiber: food.fiber }
    );
    setSelectedFood(food.id);
    setTimeout(() => setSelectedFood(null), 2000);
  };

  const categories = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto min-h-screen">
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Meals & Nutrition</h1>
        <p className="text-muted-foreground text-lg">Log your meals to hit your daily targets.</p>
      </header>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input 
            type="text"
            placeholder="Search foods, recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary shadow-sm text-lg"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
          <button 
            onClick={() => setCategory(null)}
            className={`px-5 py-3 rounded-2xl whitespace-nowrap font-medium transition-colors ${!category ? 'bg-primary text-primary-foreground shadow-md' : 'bg-card text-foreground border border-border hover:bg-muted'}`}
          >
            All
          </button>
          {categories.map(c => (
            <button 
              key={c}
              onClick={() => setCategory(c)}
              className={`px-5 py-3 rounded-2xl whitespace-nowrap font-medium transition-colors ${category === c ? 'bg-primary text-primary-foreground shadow-md' : 'bg-card text-foreground border border-border hover:bg-muted'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {foods.map((food, i) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2, delay: i * 0.05 }}
              key={food.id}
            >
              <GlassCard className="flex flex-col h-full overflow-hidden border border-border/50 group">
                <div className="h-48 overflow-hidden relative">
                  <img src={food.image} alt={food.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 text-white">
                    <span className="px-2 py-1 text-xs font-bold rounded-md bg-black/50 backdrop-blur-md uppercase tracking-wider">{food.category}</span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2 gap-2">
                    <h3 className="font-bold text-lg leading-tight">{food.name}</h3>
                    <div className="flex items-center text-primary bg-primary/10 px-2 py-1 rounded-md text-sm font-bold shrink-0">
                      <Flame className="w-3 h-3 mr-1" />
                      {food.calories}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {food.prepTime}m</span>
                    <span>•</span>
                    <span>{food.serving}</span>
                  </div>

                  <div className="flex gap-2 mb-6">
                    <div className="flex-1 bg-muted/50 rounded-lg p-2 text-center">
                      <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Prot</div>
                      <div className="font-semibold text-sm">{food.protein}g</div>
                    </div>
                    <div className="flex-1 bg-muted/50 rounded-lg p-2 text-center">
                      <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Carb</div>
                      <div className="font-semibold text-sm">{food.carbs}g</div>
                    </div>
                    <div className="flex-1 bg-muted/50 rounded-lg p-2 text-center">
                      <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Fat</div>
                      <div className="font-semibold text-sm">{food.fat}g</div>
                    </div>
                  </div>

                  <button 
                    onClick={() => handleAddMeal(food)}
                    disabled={selectedFood === food.id}
                    className={`mt-auto w-full py-3 rounded-xl font-bold flex items-center justify-center transition-all ${
                      selectedFood === food.id 
                        ? 'bg-accent text-white shadow-lg shadow-accent/20' 
                        : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'
                    }`}
                  >
                    {selectedFood === food.id ? (
                      <><Check className="w-5 h-5 mr-2" /> Added</>
                    ) : (
                      <><Plus className="w-5 h-5 mr-2" /> Log Meal</>
                    )}
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {foods.length === 0 && (
        <div className="text-center py-20">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 text-muted-foreground">
            <Search className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold mb-2">No meals found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
