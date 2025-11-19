'use client';

import { useRouter } from 'next/navigation';
import { allFlavors } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Flame, Star, Leaf, Soup, CookingPot } from 'lucide-react';
import Link from 'next/link';
import { BackButton } from '@/components/back-button';
import { cn } from '@/lib/utils';


const flavorIcons: { [key: string]: React.ReactNode } = {
  'Cay': <Flame className="w-8 h-8 mb-2" />,
  'Chua': <CookingPot className="w-8 h-8 mb-2" />,
  'Ngọt': <Star className="w-8 h-8 mb-2" />,
  'Thanh đạm': <Leaf className="w-8 h-8 mb-2" />,
  'Béo ngậy': <Soup className="w-8 h-8 mb-2" />
};

export default function TimTheoViPage() {
  const router = useRouter();

  const handleFlavorClick = (flavorId: number) => {
    router.push(`/tim-kiem?flavors=${flavorId}`);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-4xl mx-auto">
        <BackButton />
        <h1 className="text-4xl font-headline font-bold mb-4">Tìm theo hương vị</h1>
        <p className="text-muted-foreground mb-8">
          Bạn đang thèm món gì? Hãy chọn hương vị bạn yêu thích để chúng tôi gợi ý món ăn nhé.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {allFlavors.map(flavor => (
             <button key={flavor.id} onClick={() => handleFlavorClick(flavor.id)} className="group text-left">
              <Card className={cn(
                  "h-full overflow-hidden transition-all duration-300 group-hover:border-primary group-hover:shadow-lg group-hover:-translate-y-1"
              )}>
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="text-primary">
                    {flavorIcons[flavor.name] || <CookingPot className="w-8 h-8 mb-2" />}
                  </div>
                  <h3 className="font-headline text-xl font-semibold">{flavor.name}</h3>
                </CardContent>
              </Card>
             </button>
          ))}
        </div>
      </div>
    </div>
  );
}
