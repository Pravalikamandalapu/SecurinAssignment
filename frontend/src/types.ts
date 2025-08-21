export type Nutrients = {
  calories?: number | string;
  carbohydrateContent?: string;
  cholesterolContent?: string;
  fiberContent?: string;
  proteinContent?: string;
  saturatedFatContent?: string;
  sodiumContent?: string;
  sugarContent?: string;
  fatContent?: string;
};

export type Recipe = {
  id: number;
  cuisine: string | null;
  title: string | null;
  rating: number | null;
  prep_time: number | null;
  cook_time: number | null;
  total_time: number | null;
  description: string | null;
  nutrients: Nutrients | null;
  serves: string | null;
};

