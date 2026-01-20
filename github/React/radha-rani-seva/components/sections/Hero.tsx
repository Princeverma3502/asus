"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1544158428-2a07c3d22153?q=80&w=2070&auto=format&fit=crop")',
          backgroundAttachment: 'fixed' 
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wide text-orange-200 bg-orange-900/40 rounded-full border border-orange-500/30 backdrop-blur-sm">
          {t.hero.badge}
        </span>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight leading-tight">
          {t.hero.title}
        </h1>
        
        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          {t.hero.subtitle}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/donate">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white border-none h-12 px-8 text-lg rounded-full">
              <Heart className="mr-2 h-5 w-5 fill-current" />
              {t.hero.ctaMain}
            </Button>
          </Link>
          
          <Link href="/events">
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/50 hover:border-white h-12 px-8 text-lg rounded-full backdrop-blur-sm">
              {t.hero.ctaSec} <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}