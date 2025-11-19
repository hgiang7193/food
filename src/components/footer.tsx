
'use client';

import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Copyright, Utensils } from 'lucide-react';
import Link from 'next/link';

export function Footer() {

  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Utensils className="h-6 w-6 text-primary" />
              <span className="font-bold font-headline text-xl">TasteMatch</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Khám phá thế giới ẩm thực Việt Nam. Tìm kiếm công thức, khám phá quán ngon và nhận gợi ý món ăn mỗi ngày.
            </p>
          </div>

          <div>
            <h3 className="font-headline font-semibold text-lg mb-4">Liên hệ</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start">
                <MapPin className="w-4 h-4 mr-3 mt-1 flex-shrink-0 text-primary" />
                <span>Việt Nam</span>
              </li>
              <li className="flex items-start">
                <Phone className="w-4 h-4 mr-3 mt-1 flex-shrink-0 text-primary" />
                <span>0911.xxx.xxx</span>
              </li>
              <li className="flex items-start">
                <Mail className="w-4 h-4 mr-3 mt-1 flex-shrink-0 text-primary" />
                <a href="mailto:youremail@gmail.com" className="hover:text-primary transition-colors">
                  youremail@gmail.com
                </a>
              </li>
            </ul>
          </div>

           <div>
            <h3 className="font-headline font-semibold text-lg mb-4">Khám phá</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/tim-theo-vi" className="text-muted-foreground hover:text-primary transition-colors">Theo vị</Link></li>
              <li><Link href="/tim-theo-nguyen-lieu" className="text-muted-foreground hover:text-primary transition-colors">Theo nguyên liệu</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Món ăn nổi bật</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-headline font-semibold text-lg mb-4">Theo dõi chúng tôi</h3>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center">
            <Copyright className="w-4 h-4 mr-1.5" /> {new Date().getFullYear()} TasteMatch. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
