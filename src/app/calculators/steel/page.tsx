
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Orbit as Rebar, Info, RotateCcw, BookOpen, HelpCircle, Construction, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function SteelCalculator() {
  const [diameter, setDiameter] = useState<number>(12); // mm
  const [length, setLength] = useState<number>(12);    // m
  const [quantity, setQuantity] = useState<number>(10);

  const [results, setResults] = useState({
    unitWeight: 0,
    totalWeight: 0,
    totalLength: 0
  });

  const calculate = () => {
    const unitW = (diameter * diameter) / 162.2;
    const totalL = length * quantity;
    const totalW = unitW * totalL;

    setResults({
      unitWeight: Number(unitW.toFixed(3)),
      totalWeight: Number(totalW.toFixed(2)),
      totalLength: totalL
    });
  };

  useEffect(() => {
    calculate();
  }, [diameter, length, quantity]);

  return (
    <div className="container mx-auto px-4 py-12 space-y-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-8 lg:grid-cols-5 items-start">
          <div className="lg:col-span-3 space-y-8">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary rounded-xl text-primary-foreground">
                <Rebar className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-4xl font-extrabold text-primary tracking-tight">Steel Weight Calculator</h1>
                <p className="text-muted-foreground">Estimate reinforcement bar (rebar) mass with industrial precision.</p>
              </div>
            </div>

            <Card className="border-border shadow-sm">
              <CardHeader>
                <CardTitle>Rebar Specification</CardTitle>
                <CardDescription>Input bar diameter and length for batch calculation.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="dia">Diameter (mm)</Label>
                    <Input id="dia" type="number" value={diameter} onChange={(e) => setDiameter(Number(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="len">Length per bar (m)</Label>
                    <Input id="len" type="number" value={length} onChange={(e) => setLength(Number(e.target.value))} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="qty">Number of Bars</Label>
                  <Input id="qty" type="number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} />
                </div>
                <div className="pt-4 border-t flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Info className="h-4 w-4" />
                    Standard length: 12m
                  </div>
                  <Button variant="outline" size="sm" onClick={() => { setDiameter(12); setLength(12); setQuantity(10); }}>
                    <RotateCcw className="h-3 w-3 mr-1" /> Reset
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-primary text-primary-foreground border-none shadow-xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Rebar className="h-32 w-32" />
              </div>
              <CardHeader>
                <CardTitle className="text-primary-foreground/80 text-lg uppercase font-bold tracking-widest">Calculated Mass</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-1">
                  <div className="text-6xl font-extrabold">{results.totalWeight.toLocaleString()} kg</div>
                  <p className="text-xs opacity-70">≈ {(results.totalWeight / 1000).toFixed(3)} Metric Tons</p>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-primary-foreground/20">
                  <div className="space-y-1">
                    <span className="text-xs opacity-70">Unit Weight</span>
                    <div className="text-xl font-bold">{results.unitWeight} kg/m</div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs opacity-70">Total Length</span>
                    <div className="text-xl font-bold">{results.totalLength} m</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-widest text-accent">
                   Structural Design
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/calculators/concrete" className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors border">
                  <span className="text-sm font-medium">Concrete Vol. Estimator</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-24 space-y-16">
          <section>
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <BookOpen className="h-7 w-7 text-accent" /> Rebar Weight Derivation
            </h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="p-8 bg-slate-900 rounded-2xl text-white font-mono text-xl overflow-x-auto border border-slate-800 shadow-inner text-center">
                W = (D² / 162.2) × L
              </div>
              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  The weight of mild steel bars is calculated based on the <strong>density of steel (7850 kg/m³)</strong>. The simplified formula <code>D²/162.2</code> allows engineers to quickly find the weight in kg per meter of length where D is in mm.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <HelpCircle className="h-7 w-7 text-accent" /> Reinforcement FAQ
            </h2>
            <Accordion type="single" collapsible className="w-full max-w-4xl border rounded-xl bg-white px-6">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left font-bold py-6">What are the standard rebar diameters used in construction?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  Standard sizes include <strong>8mm, 10mm, 12mm, 16mm, 20mm, 25mm, and 32mm</strong>. For residential slabs, 10mm or 12mm bars are common for temperature reinforcement.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left font-bold py-6">How do I account for overlapping (Lapping)?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  Lapping is required when two bars must be joined to reach a longer length. Typically, a lap length of <strong>50 times the diameter (50D)</strong> is used for tension zones. You should add this extra length to your calculations.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>

          <section className="border-l-4 border-accent p-8 bg-accent/5 rounded-r-2xl">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Construction className="h-5 w-5 text-accent" /> Code Reference
            </h3>
            <p className="text-muted-foreground leading-relaxed italic">
              Weight calculations comply with <strong>IS 1786</strong> and <strong>ASTM A615</strong> standards for deformed and plain carbon-steel bars for concrete reinforcement.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
