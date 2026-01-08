import { useState, useEffect } from 'react';
import { Food } from './types';
import { SpinWheel } from './components/SpinWheel';
import { FoodEditor } from './components/FoodEditor';
import foodsData from './data/foods.json';
import './App.css';

function App() {
  const [foods, setFoods] = useState<Food[]>([]);

  useEffect(() => {
    // Load initial data from JSON
    setFoods(foodsData as Food[]);
  }, []);

  const handleFoodsChange = (newFoods: Food[]) => {
    setFoods(newFoods);
    // Optionally save to localStorage
    localStorage.setItem('foods', JSON.stringify(newFoods));
  };

  useEffect(() => {
    // Load from localStorage if available
    const savedFoods = localStorage.getItem('foods');
    if (savedFoods) {
      try {
        const parsed = JSON.parse(savedFoods);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setFoods(parsed);
        }
      } catch (error) {
        console.error('Error loading foods from localStorage:', error);
      }
    }
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>🍽️ Food Wheel</h1>
        <p>Spin the wheel to decide what to eat!</p>
      </header>

      <main className="app-main">
        <div className="wheel-section">
          <SpinWheel foods={foods} />
        </div>

        <div className="editor-section">
          <FoodEditor foods={foods} onFoodsChange={handleFoodsChange} />
        </div>
      </main>
    </div>
  );
}

export default App;

