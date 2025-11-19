'use client';

import Link from 'next/link';
import { Suspense } from 'react';
import { Button } from '@/components/ui/button';
import { HeaderSearchBar } from '@/components/header-search-bar';
import { ThemeToggle } from '@/components/theme-toggle';
import { Utensils } from 'lucide-react';


export default function Header() {

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
            <Utensils className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline inline-block">TasteMatch</span>
        </Link>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
            <div className="w-full flex-1 md:w-auto md:flex-none">
            <Suspense fallback={<div className="h-10 w-64 rounded-md bg-muted animate-pulse" />}>
                <HeaderSearchBar />
            </Suspense>
            </div>
            <nav className="flex items-center gap-1">
            <Button variant="ghost" asChild>
                <Link href="/tim-theo-vi">Theo vị</Link>
            </Button>
            <Button variant="ghost" asChild>
                <Link href="/tim-theo-nguyen-lieu">Theo nguyên liệu</Link>
            </Button>
            <ThemeToggle />
            </nav>
        </div>
        </div>
    </header>
  );
}
