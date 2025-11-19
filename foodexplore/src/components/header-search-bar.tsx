'use client';

import { useState, useEffect, useCallback, type KeyboardEvent } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { autocompleteDishName } from '@/ai/flows/autocomplete-dish-name';

export function HeaderSearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);

  useEffect(() => {
    const q = searchParams.get('q') || '';
    
    if (pathname.includes('/tim-kiem') || pathname.includes('/tim-theo-nguyen-lieu')) {
        if (q !== searchTerm) {
            setSearchTerm(q);
        }
    } else {
        if (searchTerm) {
          setSearchTerm('');
        }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, pathname]);


  const handleSearch = (term: string) => {
    const trimmedTerm = term.trim();
    if (!trimmedTerm) {
      return;
    }
  
    const newPath = `/tim-kiem?q=${encodeURIComponent(trimmedTerm)}`;
    router.push(newPath);
    setPopoverOpen(false);
  };
  
  
  const getSuggestions = useCallback(async (term: string) => {
    if (term.length < 2) {
      setSuggestions([]);
      setPopoverOpen(false);
      return;
    }
    setLoading(true);
    try {
      const result = await autocompleteDishName({ partialDishName: term });
      setSuggestions(result.suggestions);
      setPopoverOpen(result.suggestions.length > 0);
    } catch (error) {
      console.error('Error fetching suggestions:', error);
      setSuggestions([]);
      setPopoverOpen(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => {
      getSuggestions(searchTerm);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [searchTerm, getSuggestions]);

  const handleSuggestionClick = (suggestion: string) => {
    setSearchTerm(suggestion);
    handleSearch(suggestion);
  };
  
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearch(searchTerm);
    }
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  return (
    <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
      <PopoverAnchor asChild>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Tìm kiếm món ăn..."
            className="pl-10 w-full"
            value={searchTerm}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={() => searchTerm && suggestions.length > 0 && setPopoverOpen(true)}
          />
        </div>
      </PopoverAnchor>
      <PopoverContent
        className="w-[--radix-popover-trigger-width] p-1"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        {loading ? (
          <div className="space-y-2 p-2">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-2/3" />
          </div>
        ) : (
          <div className="flex flex-col">
            {suggestions.map((suggestion, index) => (
              <Button
                key={index}
                variant="ghost"
                className="justify-start h-10"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                {suggestion}
              </Button>
            ))}
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
