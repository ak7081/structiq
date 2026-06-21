"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { 
  BrickWall, 
  Droplets, 
  Orbit as Rebar, 
  ArrowRight, 
  LayoutGrid, 
  Paintbrush, 
  Layers, 
  Box, 
  Waves, 
  Mountain,
  BadgeCheck,
  Search,
  Filter
} from "lucide-react";

const CATEGORIES = ["All", "Structural & Masonry", "Finishing & Coating", "Materials & Bulk", "Utilities & Storage"];

const ALL_TOOLS = [
  {
    category: "Structural & Masonry",
    title: "Brick Quantity",
    desc: "Calculate bricks and mortar for wall surfaces.",
    icon: BrickWall,
    href: "/calculators/brick",
    tags: ["Masonry", "Estimating"]
  },
  {
    category: "Structural & Masonry",
    title: "Concrete Volume",
    desc: "Compute concrete for slabs, beams, and columns.",
    icon: Droplets,
    href: "/calculators/concrete",
    tags: ["Structural", "Slab"]
  },
  {
    category: "Structural & Masonry",
    title: "Steel Weight",
    desc: "Determine rebar weight based on diameter and length.",
    icon: Rebar,
    href: "/calculators/steel",
    tags: ["Reinforcement", "Rebar"]
  },
  {
    category: "Finishing & Coating",
    title: "Tile Calculator",
    desc: "Estimate tiles for floors and walls with joint offsets.",
    icon: LayoutGrid,
    href: "/calculators/tile",
    tags: ["Finishing", "Flooring"]
  },
  {
    category: "Finishing & Coating",
    title: "Paint Calculator",
    desc: "Calculate required paint volume for interior/exterior walls.",
    icon: Paintbrush,
    href: "/calculators/paint",
    tags: ["Coating", "Decor"]
  },
  {
    category: "Finishing & Coating",
    title: "Plaster Calculator",
    desc: "Determine cement and sand required for wall plastering.",
    icon: Layers,
    href: "/calculators/plaster",
    tags: ["Finishing", "Masonry"]
  },
  {
    category: "Materials & Bulk",
    title: "Cement Quantity",
    desc: "Break down cement bags required for a volume of concrete.",
    icon: Box,
    href: "/calculators/cement",
    tags: ["Materials", "Bags"]
  },
  {
    category: "Materials & Bulk",
    title: "Sand Volume",
    desc: "Estimate sand required based on mix proportions.",
    icon: Waves,
    href: "/calculators/sand",
    tags: ["Materials", "Aggregate"]
  },
  {
    category: "Materials & Bulk",
    title: "Aggregate Calculator",
    desc: "Calculate coarse aggregate volume for your project.",
    icon: Mountain,
    href: "/calculators/aggregate",
    tags: ["Materials", "Bulk"]
  },
  {
    category: "Utilities & Storage",
    title: "Water Tank",
    desc: "Determine storage capacity in liters for any tank size.",
    icon: Droplets,
    href: "/calculators/water-tank",
    tags: ["Plumbing", "Storage"]
  }
];

export default function CalculatorsHub() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("All");

  const filteredTools = ALL_TOOLS.filter(tool => {
    const matchesSearch = tool.title.toLowerCase().includes(search.toLowerCase()) || 
                         tool.desc.toLowerCase().includes(search.toLowerCase());
    const matchesTab = activeTab === "All" || tool.category === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="mb-16 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary border border-primary/20">
              <BadgeCheck className="h-4 w-4 mr-2" />
              Civil Engineering Toolkit v4.0
            </div>
            <h1 className="font-headline text-5xl font-extrabold text-slate-900 tracking-tight lg:text-6xl">Engineering Suite</h1>
            <p className="text-xl text-slate-500 max-w-2xl font-medium">
              Professional grade tools for precision analysis. Search our library of ASTM and IS compliant calculators.
            </p>
          </div>
          
          <div className="relative w-full lg:max-w-md group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-primary transition-colors" />
            <Input 
              placeholder="Search calculators (e.g. 'Concrete', 'Rebar')..." 
              className="pl-12 h-14 rounded-2xl border-slate-200 bg-white shadow-sm focus:ring-primary focus:border-primary text-lg"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pb-4">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all border ${
                activeTab === cat 
                  ? "bg-primary text-white border-primary shadow-lg scale-105" 
                  : "bg-white text-slate-500 border-slate-200 hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredTools.map((tool) => (
          <Link key={tool.href} href={tool.href} className="group">
            <Card className="h-full transition-all duration-300 hover:shadow-[0_20px_50px_rgba(37,99,235,0.1)] hover:-translate-y-2 bg-white/50 backdrop-blur-sm border-slate-200 overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <tool.icon className="h-24 w-24" />
              </div>
              <CardHeader className="relative z-10">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground transition-all group-hover:scale-110 shadow-xl group-hover:bg-accent group-hover:text-white">
                  <tool.icon className="h-8 w-8" />
                </div>
                <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors">{tool.title}</CardTitle>
                <CardDescription className="text-base mt-3 italic leading-relaxed text-slate-500">{tool.desc}</CardDescription>
              </CardHeader>
              <CardContent className="relative z-10 space-y-6">
                <div className="flex flex-wrap gap-2">
                  {tool.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-lg bg-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-600">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center text-sm text-accent font-black uppercase tracking-widest group-hover:underline">
                  Launch Tool <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-2" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {filteredTools.length === 0 && (
        <div className="text-center py-24 glass rounded-[3rem]">
          <Search className="h-16 w-16 text-slate-200 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-slate-900">No calculators found</h3>
          <p className="text-slate-500 mt-2">Try adjusting your search or filters.</p>
          <Button variant="link" className="mt-4 text-primary font-bold" onClick={() => { setSearch(""); setActiveTab("All"); }}>
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  );
}