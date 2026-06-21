"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  BrickWall, 
  Droplets, 
  Orbit as Rebar, 
  ArrowRight, 
  ShieldCheck, 
  Zap,
  Smartphone,
  Ruler,
  BadgeCheck,
  Star,
  Quote,
  Scale,
  Layers,
  LayoutGrid,
  Paintbrush,
  Construction,
  Calculator,
  HardHat,
  ArrowUpRight,
  ChevronRight,
  TrendingUp,
  Box,
  CheckCircle2
} from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const dashboardImage = PlaceHolderImages.find(img => img.id === "hero-dashboard");
  
  // Live Preview State
  const [wallLength, setWallLength] = useState(10);
  const [wallHeight, setWallHeight] = useState(3);
  const [brickCount, setBrickCount] = useState(0);
  const [mortarVol, setMortarVol] = useState(0);

  useEffect(() => {
    // Simple real-time calculation for preview
    // Standard brick (230x75) + 10mm mortar
    const bricksPerM2 = 50; 
    const area = wallLength * wallHeight;
    setBrickCount(Math.ceil(area * bricksPerM2 * 1.05)); // 5% waste
    setMortarVol(Number((area * 0.02).toFixed(2))); // Approx 0.02m3 per m2
  }, [wallLength, wallHeight]);

  const stats = [
    { label: "Engineering Calculators", val: "20+", icon: Calculator },
    { label: "ASTM & IS Standards", val: "Compliant", icon: Scale },
    { label: "Formula Accuracy", val: "99.9%", icon: CheckCircle2 },
    { label: "Calculations Performed", val: "10,000+", icon: TrendingUp }
  ];

  const tools = [
    { title: "Concrete Calculator", desc: "Slabs, beams & columns", icon: Droplets, href: "/calculators/concrete" },
    { title: "Brick Estimator", desc: "Wall masonry units", icon: BrickWall, href: "/calculators/brick" },
    { title: "Steel Weight", desc: "Rebar mass & tons", icon: Rebar, href: "/calculators/steel" },
    { title: "Plaster Calculator", desc: "Internal/external finish", icon: Layers, href: "/calculators/plaster" },
    { title: "Excavation", desc: "Earthwork & trenches", icon: HardHat, href: "/calculators" },
    { title: "Tile Calculator", desc: "Floor & wall layouts", icon: LayoutGrid, href: "/calculators/tile" },
    { title: "Paint Calculator", desc: "Coats & liters needed", icon: Paintbrush, href: "/calculators/paint" },
    { title: "Unit Converter", desc: "Global metric/imperial", icon: Ruler, href: "/resources" }
  ];

  return (
    <div className="flex flex-col w-full selection:bg-primary/20">
      {/* Hero Section */}
      <section className="relative w-full py-20 lg:py-32 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16 lg:mb-24">
            <div className="inline-flex items-center rounded-full bg-primary/5 px-4 py-1.5 text-sm font-semibold text-primary border border-primary/10 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <BadgeCheck className="h-4 w-4 mr-2" />
              Trusted by 500+ Engineering Firms
            </div>
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
              Professional Civil Engineering <br />
              <span className="text-primary italic">Calculators</span> & Estimation Tools
            </h1>
            <p className="text-xl text-slate-500 max-w-2xl font-medium leading-relaxed mb-10">
              Calculate concrete, steel, bricks, plastering, excavation and quantity surveying estimates using ASTM and IS compliant engineering formulas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="h-14 px-10 text-lg rounded-xl bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all hover:scale-105">
                <Link href="/calculators">Start Calculating</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="h-14 px-10 text-lg rounded-xl border-slate-200 hover:bg-slate-50">
                <Link href="/calculators">View All Tools</Link>
              </Button>
            </div>
          </div>

          {/* Hero Dashboard & Floating Cards */}
          <div className="relative max-w-6xl mx-auto group">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 to-orange-500/10 blur-3xl opacity-50 group-hover:opacity-75 transition duration-1000" />
            <div className="relative rounded-[2rem] border border-slate-200 bg-white/50 backdrop-blur-sm p-3 shadow-2xl">
              <div className="relative overflow-hidden rounded-[1.5rem] border bg-slate-100 aspect-[16/9] w-full">
                <Image 
                  src={dashboardImage?.imageUrl || "https://picsum.photos/seed/structiq-dashboard/1400/900"} 
                  alt="Civil Engineering Dashboard" 
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  priority
                  data-ai-hint="civil engineering quantity survey dashboard"
                />
              </div>
            </div>

            {/* Floating Metric Cards */}
            <div className="hidden lg:block">
              <div className="absolute -top-10 -left-10 glass p-6 rounded-2xl shadow-xl border-white/40 animate-bounce-subtle">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Droplets className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Concrete Quantity</p>
                    <p className="text-xl font-black text-slate-900">42.5 m³</p>
                  </div>
                </div>
              </div>
              <div className="absolute top-20 -right-12 glass p-6 rounded-2xl shadow-xl border-white/40 delay-300">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-600">
                    <Rebar className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Steel Weight</p>
                    <p className="text-xl font-black text-slate-900">3.8 Tons</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-10 -right-4 glass p-6 rounded-2xl shadow-xl border-white/40">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-600">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Cost Analysis</p>
                    <p className="text-xl font-black text-slate-900">$12,450.00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-slate-100 bg-slate-50/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center text-center p-8 rounded-3xl bg-white border border-slate-200/60 shadow-sm transition-all hover:shadow-md">
                <div className="h-12 w-12 rounded-2xl bg-primary/5 text-primary flex items-center justify-center mb-6">
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="text-3xl font-black text-slate-900 mb-2">{stat.val}</div>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase Section */}
      <section className="py-24 md:py-32 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">Professional Engineering Showcase</h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              A comprehensive library of calculators designed for site engineers and structural consultants.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.map((tool, i) => (
              <Link key={i} href={tool.href} className="group">
                <Card className="h-full border-slate-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 overflow-hidden">
                  <CardHeader className="p-8">
                    <div className="mb-6 h-14 w-14 rounded-2xl bg-slate-50 text-slate-900 group-hover:bg-primary group-hover:text-white transition-colors flex items-center justify-center">
                      <tool.icon className="h-7 w-7" />
                    </div>
                    <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">{tool.title}</CardTitle>
                    <CardDescription className="text-slate-500 mt-2">{tool.desc}</CardDescription>
                  </CardHeader>
                  <CardContent className="px-8 pb-8 pt-0">
                    <div className="flex items-center text-xs font-black uppercase tracking-widest text-primary group-hover:underline">
                      Calculate <ChevronRight className="ml-1 h-3 w-3" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Live Preview Section */}
      <section className="py-24 md:py-32 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center text-accent font-bold uppercase tracking-widest text-sm">
                <Zap className="h-4 w-4 mr-2" /> Live Product Demo
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Experience Real-Time <br />Engineered Results</h2>
              <p className="text-xl text-slate-400 leading-relaxed">
                Our tools aren't just static forms. They are dynamic calculation engines that adjust for material density, wastage factors, and industrial standards instantly.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4 p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center text-accent shrink-0">
                    <Scale className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">ASTM & IS Logic</h4>
                    <p className="text-slate-400 text-sm">Every calculation follows international building code protocols.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Quantity Surveying</h4>
                    <p className="text-slate-400 text-sm">Built-in buffers for wastage and site spillage (standard 5-10%).</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass p-8 md:p-12 rounded-[2.5rem] border-white/10 shadow-2xl">
              <div className="space-y-10">
                <div className="flex items-center justify-between border-b border-white/10 pb-6">
                  <div className="flex items-center gap-3">
                    <BrickWall className="h-6 w-6 text-accent" />
                    <h3 className="text-xl font-bold">Brick Estimator Preview</h3>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full text-slate-400">Live Simulation</span>
                </div>
                <div className="grid gap-8">
                  <div className="space-y-3">
                    <Label className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Wall Length (m)</Label>
                    <div className="relative">
                      <Input 
                        type="number" 
                        value={wallLength} 
                        onChange={(e) => setWallLength(Number(e.target.value))}
                        className="bg-white/5 border-white/10 text-white h-14 rounded-xl text-lg focus:ring-accent"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">m</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Wall Height (m)</Label>
                    <div className="relative">
                      <Input 
                        type="number" 
                        value={wallHeight} 
                        onChange={(e) => setWallHeight(Number(e.target.value))}
                        className="bg-white/5 border-white/10 text-white h-14 rounded-xl text-lg focus:ring-accent"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">m</span>
                    </div>
                  </div>
                </div>
                <div className="pt-8 border-t border-dashed border-white/10 space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-medium">Estimated Bricks:</span>
                    <span className="text-4xl font-black text-white">{brickCount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-medium">Mortar Volume:</span>
                    <span className="text-2xl font-bold text-accent">{mortarVol} m³</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 md:py-32 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">Engineered for Reliability</h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto italic">
              Premium features designed for structural engineers and quantity surveyors.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Verified Formulas", d: "Every mathematical path is checked against structural standards.", icon: ShieldCheck },
              { t: "ASTM & IS Compliance", d: "Global building code support for multiple regions.", icon: Scale },
              { t: "Waste Optimization", d: "Smart buffers account for site spillage and cutting.", icon: Ruler },
              { t: "Instant Results", d: "Sub-millisecond processing for complex quantity estimates.", icon: Zap },
              { t: "Mobile Friendly", d: "Field-first design for on-site calculations on any device.", icon: Smartphone },
              { t: "Professional Reports", d: "Clear breakdowns ready for project documentation.", icon: Box },
              { t: "Quantity Surveying", d: "Advanced tools for material procurement logistics.", icon: Calculator },
              { t: "Cloud Based", d: "Access your toolkit anywhere in the world, securely.", icon: Construction }
            ].map((feature, idx) => (
              <div key={idx} className="group p-8 rounded-[2rem] bg-slate-50/50 border border-slate-200/60 transition-all hover:bg-white hover:shadow-2xl hover:shadow-primary/5">
                <div className="h-14 w-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-7 w-7" />
                </div>
                <h4 className="font-bold text-xl text-slate-900 mb-3">{feature.t}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-slate-900 text-white border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-3xl font-extrabold mb-4">Built By Engineers, For Engineers</h2>
              <p className="text-slate-400 leading-relaxed">
                StructIQ was developed to solve the inconsistencies in manual site estimations. Our verification process involves rigorous testing against established building codes, ensuring that your procurement orders are accurate down to the last unit.
              </p>
            </div>
            <div className="flex gap-4">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
                <div className="text-3xl font-black text-primary mb-1">100%</div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Logic Verified</div>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
                <div className="text-3xl font-black text-accent mb-1">0.0</div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Errors Found</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-3">
            {[
              { q: "StructIQ has reduced our estimation time dramatically. It's an indispensable field tool for our junior engineers.", a: "Site Engineer", r: "Skyscraper Construction Group" },
              { q: "The ASTM compliance is a game changer for our international projects. Precision is unmatched in a web toolkit.", a: "Structural Consultant", r: "Global Design Studio" },
              { q: "Finally a quantity surveying tool that accounts for wastage buffer correctly. It has saved us thousands in over-ordering.", a: "Quantity Surveyor", r: "Metropolitan Builders" }
            ].map((t, i) => (
              <div key={i} className="p-10 rounded-[2.5rem] bg-slate-50/50 border border-slate-200/60 relative group hover:bg-white hover:shadow-2xl transition-all">
                <Quote className="h-10 w-10 text-primary/10 absolute top-8 right-8" />
                <div className="flex gap-1 mb-6 text-accent">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-current" />)}
                </div>
                <p className="text-lg font-medium text-slate-700 leading-relaxed mb-8 italic">"{t.q}"</p>
                <div className="flex items-center gap-4 border-t border-slate-200 pt-6">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                    {t.a.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{t.a}</p>
                    <p className="text-xs text-slate-500 font-medium">{t.r}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-slate-950 overflow-hidden relative border-t border-white/5">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="absolute -top-40 -right-40 h-[30rem] w-[30rem] bg-primary/20 blur-[150px] rounded-full" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto space-y-12">
            <h2 className="text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tight">
              Ready to streamline your <br />
              <span className="text-accent">engineering calculations?</span>
            </h2>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto font-medium leading-relaxed">
              Join thousands of quantity surveyors and site professionals using StructIQ for precise material estimation and structural analysis.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
              <Button size="lg" asChild className="h-20 bg-primary hover:bg-blue-600 text-white border-none px-12 text-2xl font-black rounded-2xl shadow-2xl transition-all hover:scale-105 shadow-primary/30">
                <Link href="/calculators">Launch Toolkit</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="h-20 border-white/20 bg-white/5 backdrop-blur-md hover:bg-white/10 text-white px-12 text-2xl font-black rounded-2xl">
                <Link href="/calculators">Explore All Tools</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
