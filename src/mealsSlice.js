// mealsSlice.js
import { createSlice } from '@reduxjs/toolkit';

export const mealsSlice = createSlice({
  name: 'meals',
  initialState: {
    // ✅ FIXED — wrapped in object instead of plain array (better practice)
    mealsList: [
      { id: 0, name: 'Breakfast', cost: 50, selected: false },  // ✅ ADDED — id field
      { id: 1, name: 'High Tea',  cost: 25, selected: false },
      { id: 2, name: 'Lunch',     cost: 65, selected: false },
      { id: 3, name: 'Dinner',    cost: 70, selected: false },
    ],
    totalMealsCost: 0, // ✅ ADDED — track total cost in state
  },

  reducers: {

    toggleMealSelection: (state, action) => {
      const meal = state.mealsList[action.payload];

      // ✅ FIXED — added safety check before toggling
      if (meal) {
        meal.selected = !meal.selected;

        // ✅ ADDED — update totalMealsCost on toggle
        if (meal.selected) {
          state.totalMealsCost += meal.cost;
        } else {
          state.totalMealsCost -= meal.cost;
        }
      }
    },

    // ✅ ADDED — reset all meals selection
    resetMeals: (state) => {
      state.mealsList.forEach((meal) => (meal.selected = false));
      state.totalMealsCost = 0;
    },

  },
});

export const {
  toggleMealSelection,
  resetMeals,       // ✅ ADDED
} = mealsSlice.actions;

export default mealsSlice.reducer;