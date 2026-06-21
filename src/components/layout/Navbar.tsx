
"use client";

import Link from "next/link";
import { Construction, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NavLinks = [
  { name: "Calculators", href: "/calculators" },
  { name: "Resources", href: "/resources" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={cn(
      "sticky top-0 z-50 w-full transition-all duration-300 border-b",
      scrolled 
        ? "bg-background/80 backdrop-blur-xl border-border py-3 shadow-sm" 
        : "bg-transparent border-transparent py-5"
    )}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-10 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg transform transition-transform group-hover:rotate-12 group-hover:scale-110">
                <Construction className="h-6 w-6" />
              </div>
              <span className="font-headline text-2xl font-black tracking-tighter text-foreground group-hover:text-primary transition-colors">
                STRUCT<span className="text-accent">IQ</span>
              </span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NavLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-muted-foreground transition-all hover:text-primary hover:translate-y-[-1px]"
              >
                {link.name}
              </Link>
            ))}
            <Button variant="default" asChild className="bg-primary hover:bg-primary/90 text-white h-11 px-6 rounded-xl font-bold shadow-md hover:shadow-lg transition-all">
              <Link href="/calculators">Get Started</Link>
            </Button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)} className="hover:bg-primary/10 rounded-xl">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Nav */}
        <div
          className={cn(
            "md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white rounded-2xl shadow-2xl mt-4",
            isOpen ? "max-h-[400px] border p-6 opacity-100" : "max-h-0 opacity-0 border-none"
          )}
        >
          <div className="flex flex-col gap-6">
            {NavLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-lg font-bold text-foreground border-b pb-2 hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Button className="w-full bg-primary h-14 rounded-xl text-lg font-bold" onClick={() => setIsOpen(false)}>
              <Link href="/calculators">Start Calculating</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
