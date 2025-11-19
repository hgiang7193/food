'use client';

import Image from 'next/image';
import type { Dish, Flavor, Ingredient } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ChefHat, ShoppingCart, Tag } from 'lucide-react';

interface DishCardProps {
  dish: Dish;
  flavors: Flavor[];
  ingredients: Ingredient[];
}

export function DishCard({ dish, flavors }: DishCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden h-full transition-all hover:shadow-xl hover:-translate-y-1 duration-300">
      <CardHeader className="p-0">
        <div className="relative aspect-video">
          <Image
            src={dish.imageUrl}
            alt={dish.name}
            data-ai-hint={dish.imageHint}
            fill
            className="object-cover bg-muted"
          />
        </div>
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <CardTitle className="font-headline text-2xl mb-2">
          {dish.name}
        </CardTitle>
        <CardDescription>{dish.description}</CardDescription>
        <div className="flex flex-wrap gap-2 mt-4">
          {flavors.slice(0, 3).map((flavor) => (
            <Badge key={flavor.id} variant="outline">
              <Tag className="w-3 h-3 mr-1.5" />
              {flavor.name}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex flex-col items-start gap-3 bg-card">
        <div className="flex gap-2 mt-4 w-full">
          {dish.recipeUrl && (
            <Button asChild size="sm" variant="outline" className="flex-1 transition-transform duration-200 hover:scale-105">
              <a
                href={dish.recipeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ChefHat className="mr-2" />
                Xem công thức
              </a>
            </Button>
          )}
          {dish.restaurantUrl && (
            <Button asChild size="sm" className="flex-1 transition-transform duration-200 hover:scale-105">
              <a
                href={dish.restaurantUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ShoppingCart className="mr-2" />
                Order ngay
              </a>
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
