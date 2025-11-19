'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useMemo, useState, useCallback, useEffect } from 'react';
import {
  allDishes,
  allFlavors,
  allIngredients,
  allIngredientCategories,
  dishFlavors,
  dishIngredients,
} from '@/lib/data';
import type { Dish } from '@/lib/types';
import { DishCard } from '@/components/dish-card';
import { FilterControls } from '@/components/filter-controls';
import { BackButton } from '@/components/back-button';
import { DishSearchBar } from '@/components/dish-search-bar';
import { useRouter } from 'next/navigation';

function SearchPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const searchTerm = searchParams.get('q') || '';
  const initialFlavors = searchParams.get('flavors');
  const initialIngredients = searchParams.get('ingredients');
  const initialType = searchParams.get('type') as Dish['type'] | 'all' || 'all';

  const [selectedFlavorIds, setSelectedFlavorIds] = useState<Set<number>>(() => 
    initialFlavors ? new Set(initialFlavors.split(',').map(Number)) : new Set()
  );
  const [selectedIngredientIds, setSelectedIngredientIds] = useState<Set<number>>(() => 
    initialIngredients ? new Set(initialIngredients.split(',').map(Number)) : new Set()
  );
  const [selectedType, setSelectedType] = useState<Dish['type'] | 'all'>(initialType);

  const [currentSearchTerm, setCurrentSearchTerm] = useState(searchTerm);

  useEffect(() => {
    setCurrentSearchTerm(searchTerm);
  }, [searchTerm]);

  const updateURL = useCallback(() => {
    const params = new URLSearchParams();
    if (currentSearchTerm) {
      params.set('q', currentSearchTerm);
    }
    if (selectedFlavorIds.size > 0) {
      params.set('flavors', Array.from(selectedFlavorIds).join(','));
    }
    if (selectedIngredientIds.size > 0) {
      params.set('ingredients', Array.from(selectedIngredientIds).join(','));
    }
    if (selectedType !== 'all') {
      params.set('type', selectedType);
    }
    router.push(`/tim-kiem?${params.toString()}`);
  }, [currentSearchTerm, selectedFlavorIds, selectedIngredientIds, selectedType, router]);
  
  useEffect(() => {
    const handler = setTimeout(() => {
        updateURL();
    }, 300);

    return () => {
        clearTimeout(handler);
    };
  }, [currentSearchTerm, selectedFlavorIds, selectedIngredientIds, selectedType, updateURL]);


  const handleSearch = (term: string) => {
    setCurrentSearchTerm(term);
  };
  
  const handleFlavorChange = (flavorId: number, isSelected: boolean) => {
    setSelectedFlavorIds((prev) => {
      const newSet = new Set(prev);
      if (isSelected) {
        newSet.add(flavorId);
      } else {
        newSet.delete(flavorId);
      }
      return newSet;
    });
  };

  const handleIngredientChange = (ingredientId: number, isSelected: boolean) => {
    setSelectedIngredientIds((prev) => {
      const newSet = new Set(prev);
      if (isSelected) {
        newSet.add(ingredientId);
      } else {
        newSet.delete(ingredientId);
      }
      return newSet;
    });
  };

  const handleTypeChange = (type: Dish['type'] | 'all') => {
    setSelectedType(type);
  };
  
  const handleResetFilters = () => {
    setSelectedFlavorIds(new Set());
    setSelectedIngredientIds(new Set());
    setSelectedType('all');
    setCurrentSearchTerm('');
  };

  const filteredDishes = useMemo(() => {
    return allDishes.filter((dish) => {
      const nameMatch =
        !currentSearchTerm ||
        dish.name.toLowerCase().includes(currentSearchTerm.toLowerCase());

      const dishFlavorIds = new Set(
        dishFlavors
          .filter((df) => df.dishId === dish.id)
          .map((df) => df.flavorId)
      );

      const flavorMatch =
        selectedFlavorIds.size === 0 ||
        Array.from(selectedFlavorIds).every((id) => dishFlavorIds.has(id));

      const dishIngredientIds = new Set(
        dishIngredients
          .filter((di) => di.dishId === dish.id)
          .map((di) => di.ingredientId)
      );
      
      const ingredientMatch =
        selectedIngredientIds.size === 0 ||
        Array.from(selectedIngredientIds).every((id) =>
          dishIngredientIds.has(id)
        );

      const typeMatch = selectedType === 'all' || dish.type === selectedType;

      return nameMatch && flavorMatch && ingredientMatch && typeMatch;
    });
  }, [currentSearchTerm, selectedFlavorIds, selectedIngredientIds, selectedType]);

  const dishData = useMemo(() => {
    return filteredDishes.map((dish) => {
      const flavors = dishFlavors
        .filter((df) => df.dishId === dish.id)
        .map((df) => allFlavors.find((f) => f.id === df.flavorId)!);

      const ingredients = dishIngredients
        .filter((di) => di.dishId === dish.id)
        .map((di) => allIngredients.find((i) => i.id === di.ingredientId)!);
      
      return { dish, flavors, ingredients };
    });
  }, [filteredDishes]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <BackButton />
      <h1 className="text-4xl font-headline font-bold mb-8">
        {searchTerm ? `Kết quả cho "${searchTerm}"` : 'Tìm kiếm món ăn'}
      </h1>

      <div className="mb-8">
        <DishSearchBar 
            onSearch={handleSearch} 
            initialTerm={currentSearchTerm} 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <FilterControls
            flavors={allFlavors}
            ingredients={allIngredients}
            ingredientCategories={allIngredientCategories}
            selectedFlavorIds={selectedFlavorIds}
            selectedIngredientIds={selectedIngredientIds}
            selectedType={selectedType}
            onFlavorChange={handleFlavorChange}
            onIngredientChange={handleIngredientChange}
            onTypeChange={handleTypeChange}
            onResetFilters={handleResetFilters}
          />
        </div>
        <div className="md:col-span-3">
          {dishData.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {dishData.map(({ dish, ...rest }) => (
                <DishCard key={dish.id} dish={dish} {...rest} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 px-4 border-2 border-dashed rounded-xl bg-card">
              <h3 className="text-xl font-semibold text-muted-foreground">
                Không tìm thấy món ăn phù hợp
              </h3>
              <p className="mt-2 text-muted-foreground">
                Hãy thử thay đổi bộ lọc hoặc tìm kiếm nhé.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Đang tải...</div>}>
      <SearchPageContent />
    </Suspense>
  )
}
