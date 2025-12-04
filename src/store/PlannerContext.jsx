import React, { createContext, useContext, useReducer } from 'react';
import roomsData from '../data/rooms.js';
import mealsData from '../data/meals.js';
import addonsData from '../data/addons.js';

const PlannerContext = createContext(null);

function reducer(state, action) {
  switch(action.type){
    case 'SET_VIEW':
      return { ...state, view: action.view };
    case 'UPDATE_QTY': {
      const { collection, id, delta } = action.payload;
      const updated = state[collection].map(i => i.id === id ? { ...i, qty: Math.max(0, (i.qty||0) + delta) } : i);
      return { ...state, [collection]: updated };
    }
    case 'RESET':
      return action.payload;
    default:
      return state;
  }
}

export function PlannerProvider({ children }){
  const initial = {
    view: 'landing',
    rooms: roomsData.map(r => ({ ...r, qty: 0 })),
    meals: mealsData.map(m => ({ ...m, qty: 0 })),
    addons: addonsData.map(a => ({ ...a, qty: 0 })),
  };

  const [state, dispatch] = useReducer(reducer, initial);

  const setView = (view) => dispatch({ type: 'SET_VIEW', view });
  const updateQty = (collection, id, delta) => dispatch({ type: 'UPDATE_QTY', payload: { collection, id, delta } });
  const reset = () => dispatch({ type: 'RESET', payload: initial });

  return (
    <PlannerContext.Provider value={{ state, setView, updateQty, reset }}>
      {children}
    </PlannerContext.Provider>
  );
}

export function usePlanner(){
  const ctx = useContext(PlannerContext);
  if(!ctx) throw new Error('usePlanner must be used inside PlannerProvider');
  return ctx;
}