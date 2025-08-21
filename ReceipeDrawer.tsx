import React from 'react';
import Drawer from '@mui/material/Drawer';
import RatingStars from 'react-rating-stars-component';
import type { Recipe } from '../types';

type Props = { recipe: Recipe | null; onClose: () => void };

export default function RecipeDrawer({ recipe, onClose }: Props) {
  return (
    <Drawer anchor="right" open={!!recipe} onClose={onClose} PaperProps={{ sx: { width: 420, p: 2 } }}>
      {!recipe ? null : (
        <div className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">{recipe.title}</h2>
            <p className="text-sm text-gray-500">{recipe.cuisine || 'Unknown cuisine'}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Rating:</span>
            <RatingStars value={Number(recipe.rating) || 0} edit={false} size={20} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-gray-100 rounded-xl p-3"><div className="text-xs text-gray-500">Total Time</div><div className="font-medium">{recipe.total_time ?? '—'} mins</div></div>
            <div className="bg-gray-100 rounded-xl p-3"><div className="text-xs text-gray-500">Serves</div><div className="font-medium">{recipe.serves ?? '—'}</div></div>
            <div className="bg-gray-100 rounded-xl p-3"><div className="text-xs text-gray-500">Prep</div><div className="font-medium">{recipe.prep_time ?? '—'} mins</div></div>
            <div className="bg-gray-100 rounded-xl p-3"><div className="text-xs text-gray-500">Cook</div><div className="font-medium">{recipe.cook_time ?? '—'} mins</div></div>
          </div>
          <div>
            <div className="text-sm font-medium mb-1">Description</div>
            <p className="text-gray-700 whitespace-pre-wrap">{recipe.description || 'No description.'}</p>
          </div>
          <div>
            <div className="text-sm font-medium mb-2">Nutrients</div>
            <table className="w-full text-sm">
              <tbody>
                {recipe.nutrients && Object.entries(recipe.nutrients).length > 0 ? (
                  [
                    'calories','carbohydrateContent','cholesterolContent','fiberContent','proteinContent','saturatedFatContent','sodiumContent','sugarContent','fatContent'
                  ].map(k => (
                    <tr key={k} className="even:bg-gray-50">
                      <td className="py-1 pr-2 text-gray-600">{k}</td>
                      <td className="py-1 font-medium">{(recipe.nutrients as any)[k] ?? '—'}</td>
                    </tr>
                  ))
                ) : (
                  <tr><td className="text-gray-500">No nutrient data</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </Drawer>
  );
}

