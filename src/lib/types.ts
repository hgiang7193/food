export interface Flavor {
  id: number;
  name: string;
}

export interface IngredientCategory {
  id: number;
  name: string;
}

export interface Ingredient {
  id: number;
  name: string;
  categoryId: number;
}

export interface Dish {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  type: 'Nấu tại nhà' | 'Quán ăn';
  recipeUrl: string | null;
  restaurantUrl: string | null;
}

export interface DishFlavor {
  dishId: number;
  flavorId: number;
}

export interface DishIngredient {
  dishId: number;
  ingredientId: number;
}
