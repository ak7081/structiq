
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Droplets, Info, RotateCcw, BookOpen, HelpCircle, ArrowRight, Construction } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function ConcreteCalculator() {
  const [length, setLength] = useState<number>(5);
  const [width, setWidth] = useState<number>(5);
  const [depth, setDepth] = useState<number>(0.1); // m
  const [wastage, setWastage] = useState<number>(10); // %

  const [results, setResults] = useState({
    volume: 0,
    withWastage: 0,
    area: 0
  });

  const calculate = () => {
    const vol = length * width * depth;
    const withW = vol * (1 + wastage / 100);
    
    setResults({
      volume: Number(vol.toFixed(3)),
      withWastage: Number(withW.toFixed(3)),
      area: Number((length * width).toFixed(2))
    });
  };

  useEffect(() => {
    calculate();
  }, [length, width, depth, wastage]);

  return (
    <div className="container mx-auto px-4 py-12 space-y-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-8 lg:grid-cols-5 items-start">
          <div className="lg:col-span-3 space-y-8">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary rounded-xl text-primary-foreground">
                <Droplets className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-4xl font-extrabold text-primary tracking-tight">Concrete Volume Calculator</h1>
                <p className="text-muted-foreground">High-precision estimator for slabs, beams, and foundations.</p>
              </div>
            </div>

            <Card className="border-border shadow-sm">
              <CardHeader>
                <CardTitle>Slab Dimensions</CardTitle>
                <CardDescription>Enter values in meters for industrial precision.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="len">Length (m)</Label>
                    <Input id="len" type="number" step="0.1" value={length} onChange={(e) => setLength(Number(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="wid">Width (m)</Label>
                    <Input id="wid" type="number" step="0.1" value={width} onChange={(e) => setWidth(Number(e.target.value))} />
                  </div>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="dep">Depth / Thickness (m)</Label>
                    <Input id="dep" type="number" step="0.01" value={depth} onChange={(e) => setDepth(Number(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="waste">Wastage Buffer (%)</Label>
                    <Input id="waste" type="number" value={wastage} onChange={(e) => setWastage(Number(e.target.value))} />
                  </div>
                </div>
                <div className="pt-4 border-t flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Info className="h-4 w-4" />
                    Standard slab: 100mm to 150mm depth
                  </div>
                  <Button variant="outline" size="sm" onClick={() => { setLength(5); setWidth(5); setDepth(0.1); setWastage(10); }}>
                    <RotateCcw className="h-3 w-3 mr-1" /> Reset
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-primary text-primary-foreground border-none shadow-xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Droplets className="h-32 w-32" />
              </div>
              <CardHeader>
                <CardTitle className="text-primary-foreground/80 text-lg uppercase font-bold tracking-widest">Total Volume</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-1">
                  <div className="text-6xl font-extrabold">{results.withWastage} m³</div>
                  <p className="text-xs opacity-70">≈ {(results.withWastage * 35.31).toFixed(2)} Cubic Feet</p>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-primary-foreground/20">
                  <div className="space-y-1">
                    <span className="text-xs opacity-70">Net Vol.</span>
                    <div className="text-xl font-bold">{results.volume} m³</div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs opacity-70">Surf. Area</span>
                    <div className="text-xl font-bold">{results.area} m²</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-widest text-accent">
                   Mix Components
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/calculators/cement" className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors border">
                  <span className="text-sm font-medium">Cement Bag Breakdown</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </Link>
                <Link href="/calculators/sand" className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors border">
                  <span className="text-sm font-medium">Fine Aggregate (Sand)</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-24 space-y-16">
          <section>
             <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <BookOpen className="h-7 w-7 text-accent" /> Understanding Concrete Volume
            </h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="p-8 bg-slate-900 rounded-2xl text-white font-mono text-xl overflow-x-auto border border-slate-800 shadow-inner text-center">
                V = L × W × D
              </div>
              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Concrete is ordered and calculated in cubic units. For rectangular footings and slabs, the volume is simply the product of its linear dimensions.
                </p>
                <div className="flex items-center gap-2 text-sm font-bold text-primary bg-primary/5 p-4 rounded-xl border border-primary/10">
                  <Construction className="h-5 w-5" />
                  Factor of Wastage: Always include 5-10% to account for spillage and uneven grade.
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <HelpCircle className="h-7 w-7 text-accent" /> Slab Engineering FAQ
            </h2>
            <Accordion type="single" collapsible className="w-full max-w-4xl border rounded-xl bg-white px-6">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left font-bold py-6">What is the standard thickness for a residential slab?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  Typically, residential driveways and garage floors are <strong>100mm (4 inches)</strong> thick. For heavier loads or poor soil conditions, <strong>150mm (6 inches)</strong> with reinforcement is recommended.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left font-bold py-6">How do I calculate volume for a circular pillar?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  Use the cylinder formula: <strong>V = π × r² × h</strong>. Where r is the radius (half the diameter) and h is the height. Stay tuned as we add dedicated column calculators to StructIQ.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left font-bold py-6">Why is the delivered volume often less than the calculated volume?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  This is often due to <strong>subgrade compaction</strong> or <strong>formwork bulging</strong>. If the ground isn't perfectly level, or if the wooden forms flex under the weight of wet concrete, you will require more material than the theoretical net volume.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>
        </div>
      </div>
    </div>
  );
}
