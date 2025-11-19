'use client';

import { useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ChefHat, Flame, Salad, Store } from 'lucide-react';
import {
  allDishes,
  allFlavors,
  allIngredients,
  dishFlavors,
  dishIngredients,
} from '@/lib/data';
import { DishCard } from '@/components/dish-card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import Autoplay from "embla-carousel-autoplay";
import { DishSearchBar } from '@/components/dish-search-bar';

export default function Home() {
  const router = useRouter();

  const featuredDishes = useMemo(() => allDishes.slice(0, 12), []);
  const hotDishes = useMemo(() => allDishes.slice(12, 20), []);

  const dishData = useMemo(() => {
    return featuredDishes.map((dish) => {
      const flavors = dishFlavors
        .filter((df) => df.dishId === dish.id)
        .map((df) => allFlavors.find((f) => f.id === df.flavorId)!);

      const ingredients = dishIngredients
        .filter((di) => di.dishId === dish.id)
        .map((di) => allIngredients.find((i) => i.id === di.ingredientId)!);
      
      return { dish, flavors, ingredients };
    });
  }, [featuredDishes]);
  
  const handleSearch = useCallback((term: string) => {
    if (term.trim()) {
      router.push(`/tim-kiem?q=${encodeURIComponent(term.trim())}`);
    }
  }, [router]);

  return (
    <div className="bg-background text-foreground">
       <section className="relative h-[400px] md:h-[500px] w-full flex items-center justify-center text-center text-white">
        <Image 
          src="https://images.unsplash.com/photo-1560762229-3d3450edacd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8dmlldG5hbWVzZSUyMGZvb2R8ZW58MHx8fHwxNzYyNTk5OTQwfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Món ăn Việt Nam"
          fill
          className="object-cover"
          data-ai-hint="vietnamese food spread"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 container px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight">Khám phá tinh hoa ẩm thực Việt</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-white/90">
            Tìm kiếm công thức, khám phá quán ngon và nhận gợi ý món ăn phù hợp với khẩu vị của bạn.
          </p>
          <div className="mt-8">
            <DishSearchBar onSearch={handleSearch} />
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="mb-12">
           <Carousel
            plugins={[
              Autoplay({
                delay: 4000,
                stopOnInteraction: true,
              }),
            ]}
            opts={{
              align: "start",
              loop: true,
            }}
            showIndicators
            className="w-full"
          >
            <CarouselContent>
              {hotDishes.map((dish) => (
                <CarouselItem key={dish.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                  <Card className="overflow-hidden">
                    <div className="relative aspect-video">
                       <Image
                        src={dish.imageUrl}
                        alt={dish.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="absolute bottom-0 left-0 p-6">
                        <h3 className="font-headline text-2xl font-bold text-white">{dish.name}</h3>
                        <p className="text-sm text-white/80 line-clamp-2">{dish.description}</p>
                      </div>
                    </div>
                  </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2" />
            <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2" />
          </Carousel>
        </section>

        <section className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Link href="/tim-theo-vi" className="group">
                <Card className="h-full overflow-hidden transition-all duration-300 hover:border-primary hover:shadow-lg hover:-translate-y-1">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <Flame className="w-12 h-12 text-primary mb-4" />
                    <h3 className="font-headline text-xl font-semibold">Tìm theo vị</h3>
                    <p className="text-muted-foreground text-sm mt-1">Chua, cay, mặn, ngọt...</p>
                  </CardContent>
                </Card>
              </Link>
               <Link href="/tim-theo-nguyen-lieu" className="group">
                <Card className="h-full overflow-hidden transition-all duration-300 hover:border-primary hover:shadow-lg hover:-translate-y-1">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <Salad className="w-12 h-12 text-primary mb-4" />
                    <h3 className="font-headline text-xl font-semibold">Tìm theo nguyên liệu</h3>
                    <p className="text-muted-foreground text-sm mt-1">Tủ lạnh còn gì, nấu món đó</p>
                  </CardContent>
                </Card>
              </Link>
            </div>
        </section>

        <section>
           <h2 className="text-3xl font-headline font-bold mb-6">Món ăn nổi bật</h2>
            {dishData.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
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
        </section>
      </main>
    </div>
  );
}
