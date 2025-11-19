'use client';

import { useRouter } from 'next/navigation';
import { allIngredients, allIngredientCategories } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BackButton } from '@/components/back-button';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';

export default function TimTheoNguyenLieuPage() {
  const router = useRouter();
  const [selectedIngredientIds, setSelectedIngredientIds] = useState<Set<number>>(new Set());

  const handleSelectIngredient = (id: number) => {
    setSelectedIngredientIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };
  
  const handleSearch = () => {
    if (selectedIngredientIds.size > 0) {
      const ingredientQuery = Array.from(selectedIngredientIds).join(',');
      router.push(`/tim-kiem?ingredients=${ingredientQuery}`);
    }
  };

  const selectedIngredients = allIngredients.filter(ing => selectedIngredientIds.has(ing.id));

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-4xl mx-auto">
        <BackButton />
        <h1 className="text-4xl font-headline font-bold mb-4">Tìm theo nguyên liệu</h1>
        <p className="text-muted-foreground mb-8">
          Chọn các nguyên liệu bạn đang có, chúng tôi sẽ gợi ý những món ăn phù hợp.
        </p>

        {selectedIngredientIds.size > 0 && (
          <Card className="mb-6 bg-secondary/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="flex-grow">
                   <h3 className="font-semibold mb-2">Nguyên liệu đã chọn:</h3>
                   <div className="flex flex-wrap gap-2">
                      {selectedIngredients.map(ing => (
                        <Badge key={ing.id} variant="secondary" className="text-base py-1 px-3">
                          {ing.name}
                           <button onClick={() => handleSelectIngredient(ing.id)} className="ml-2 rounded-full hover:bg-black/20">
                              <X className="w-3.5 h-3.5" />
                           </button>
                        </Badge>
                      ))}
                   </div>
                </div>
                <Button onClick={handleSearch} size="lg">
                  Tìm {selectedIngredientIds.size} món
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-6">
          {allIngredientCategories.map(category => (
            <div key={category.id}>
              <h2 className="text-2xl font-bold font-headline mb-4 pb-2 border-b-2 border-primary">{category.name}</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {allIngredients
                  .filter(ing => ing.categoryId === category.id)
                  .map(ingredient => (
                    <Button
                      key={ingredient.id}
                      variant={selectedIngredientIds.has(ingredient.id) ? 'default' : 'outline'}
                      onClick={() => handleSelectIngredient(ingredient.id)}
                      className="w-full h-12 text-sm justify-center"
                    >
                      {ingredient.name}
                    </Button>
                  ))
                }
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
