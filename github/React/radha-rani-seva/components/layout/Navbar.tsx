"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Heart, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext"; // Import Hook

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage(); // Use Hook

  const toggleLanguage = () => {
    setLanguage(language === "hi" ? "en" : "hi");
  };

  const navLinks = [
    { name: t.nav.home, href: "/" },
    { name: t.nav.events, href: "/events" },
    { name: t.nav.contact, href: "/contact" },
    { name: t.nav.admin, href: "/admin" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-orange-600">{t.hero.title}</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm font-medium text-gray-700 hover:text-orange-600 transition-colors">
                {link.name}
              </Link>
            ))}
            
            {/* Language Toggle Button */}
            <Button variant="ghost" size="sm" onClick={toggleLanguage} className="gap-2">
              <Globe className="h-4 w-4" />
              {language === "hi" ? "English" : "हिंदी"}
            </Button>

            <Link href="/donate">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white gap-2">
                <Heart className="h-4 w-4" /> {t.nav.donate}
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={toggleLanguage}>
              {language === "hi" ? "EN" : "HI"}
            </Button>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-gray-700">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden border-t bg-white px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-orange-50">
              {link.name}
            </Link>
          ))}
          <Link href="/donate" onClick={() => setIsOpen(false)}>
            <Button className="w-full bg-orange-500 mt-4">{t.nav.donate}</Button>
          </Link>
        </div>
      )}
    </nav>
  );
}