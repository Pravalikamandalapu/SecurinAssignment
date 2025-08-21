import React from 'react';
import RecipeTable from './components/RecipeTable';

export default function App() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Recipe Explorer</h1>
      <p className="text-gray-600 mb-6">Browse, filter, and inspect recipes.</p>
      <RecipeTable />
    </div>
  );
}
