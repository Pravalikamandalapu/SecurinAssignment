import React, { useState } from 'react';

type Props = {
  onSearch: (params: Record<string, string>) => void;
};

export default function Filters({ onSearch }: Props) {
  const [title, setTitle] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [rating, setRating] = useState('');
  const [totalTime, setTotalTime] = useState('');
  const [calories, setCalories] = useState('');

  const apply = () => {
    const p: Record<string, string> = {};
    if (title) p.title = title;
    if (cuisine) p.cuisine = cuisine;
    if (rating) p.rating = rating; // e.g., ">=4.5"
    if (totalTime) p.total_time = totalTime; // e.g., "<=120"
    if (calories) p.calories = calories; // e.g., "<=400"
    onSearch(p);
  };

  const reset = () => {
    setTitle(''); setCuisine(''); setRating(''); setTotalTime(''); setCalories('');
    onSearch({});
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-4">
      <input className="border rounded-xl p-2" placeholder="Title contains…" value={title} onChange={e=>setTitle(e.target.value)} />
      <input className="border rounded-xl p-2" placeholder="Cuisine (exact)" value={cuisine} onChange={e=>setCuisine(e.target.value)} />
      <input className="border rounded-xl p-2" placeholder="Rating (e.g. >=4.5)" value={rating} onChange={e=>setRating(e.target.value)} />
      <input className="border rounded-xl p-2" placeholder="Total time (e.g. <=120)" value={totalTime} onChange={e=>setTotalTime(e.target.value)} />
      <input className="border rounded-xl p-2" placeholder="Calories (e.g. <=400)" value={calories} onChange={e=>setCalories(e.target.value)} />
      <div className="col-span-1 md:col-span-5 flex gap-2">
        <button onClick={apply} className="px-4 py-2 bg-blue-600 text-white rounded-xl">Apply</button>
        <button onClick={reset} className="px-4 py-2 bg-gray-200 rounded-xl">Reset</button>
      </div>
    </div>
  );
}
