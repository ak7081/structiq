"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Box, Info, RotateCcw, BookOpen, HelpCircle, ArrowRight, Construction } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function CementCalculator() {
  const [concreteVol, setConcreteVol] = useState<number>(10);
  const [mixC, setMixC] = useState<number>(1);
  const [mixS, setMixS] = useState<number>(1.5);
  const [mixA, setMixA] = useState<number>(3);
  const [wastage, setWastage] = useState<number>(5);

  const [bags, setBags] = useState<number>(0);

  const calculate = () => {
    // Dry volume factor for concrete is approx 1.54
    const dryVol = concreteVol * 1.54 * (1 + wastage / 100);
    const sumRatio = mixC + mixS + mixA;
    const cementVol = (mixC / sumRatio) * dryVol;
    
    // 1 bag = 50kg = 0.0347 m3
    const totalBags = cementVol / 0.0347;
    setBags(Number(totalBags.toFixed(2)));
  };

  useEffect(() => {
    calculate();
  }, [concreteVol, mixC, mixS, mixA, wastage]);

  return (
    <div className="container mx-auto px-4 py-12 space-y-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-8 lg:grid-cols-5 items-start">
          <div className="lg:col-span-3 space-y-8">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary rounded-xl text-primary-foreground">
                <Box className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-4xl font-extrabold text-primary tracking-tight">Cement Quantity Calculator</h1>
                <p className="text-muted-foreground">Professional grade estimator for procurement and site logistics.</p>
              </div>
            </div>

            <Card className="border-border shadow-sm">
              <CardHeader>
                <CardTitle>Concrete Parameters</CardTitle>
                <CardDescription>Define your mix grade and total wet volume.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="vol">Required Concrete Volume (m³)</Label>
                  <Input id="vol" type="number" step="0.1" value={concreteVol} onChange={(e) => setConcreteVol(Number(e.target.value))} />
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="space-y-2">
                    <Label>Cement Ratio</Label>
                    <Input type="number" step="0.5" value={mixC} onChange={(e) => setMixC(Number(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label>Sand Ratio</Label>
                    <Input type="number" step="0.5" value={mixS} onChange={(e) => setMixS(Number(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label>Aggregate Ratio</Label>
                    <Input type="number" step="0.5" value={mixA} onChange={(e) => setMixA(Number(e.target.value))} />
                  </div>
                </div>
                <div className="pt-4 border-t flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Info className="h-4 w-4" />
                    M20 (1 : 1.5 : 3) is standard for slabs.
                  </div>
                  <Button variant="outline" size="sm" onClick={() => { setConcreteVol(10); setMixC(1); setMixS(1.5); setMixA(3); setWastage(5); }}>
                    <RotateCcw className="h-3 w-3 mr-1" /> Reset
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-primary text-primary-foreground border-none shadow-xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Box className="h-32 w-32" />
              </div>
              <CardHeader>
                <CardTitle className="text-primary-foreground/80 text-lg uppercase tracking-wider font-bold">Requirement</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-1">
                  <span className="text-sm opacity-70">Total Cement Bags</span>
                  <div className="text-6xl font-extrabold">{bags}</div>
                  <p className="text-xs opacity-60">Based on standard 50kg bags</p>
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
                <Link href="/calculators/sand" className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors border">
                  <span className="text-sm font-medium">Fine Aggregate (Sand)</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </Link>
                <Link href="/calculators/aggregate" className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors border">
                  <span className="text-sm font-medium">Coarse Aggregate</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-24 space-y-16">
          <section>
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <BookOpen className="h-7 w-7 text-accent" /> Scientific Methodology
            </h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="p-8 bg-slate-900 rounded-2xl text-white font-mono text-lg overflow-x-auto border border-slate-800 shadow-inner">
                V_dry = V_wet × 1.54
                <br />
                C_bags = (Ratio_C / Sum_Ratios) × V_dry / 0.0347
              </div>
              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Concrete components shrink when water is added. We apply a <strong>dry volume conversion factor of 1.54</strong> to account for the void spaces between cement, sand, and aggregate particles.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <HelpCircle className="h-7 w-7 text-accent" /> Engineering FAQ
            </h2>
            <Accordion type="single" collapsible className="w-full max-w-4xl border rounded-xl bg-white px-6">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left font-bold py-6">Why is the factor 1.54 used for dry volume?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  When cement, sand, and aggregates are mixed with water, the smaller particles (cement and sand) fill the voids between the larger coarse aggregates. This causes the total volume to decrease. To produce 1m³ of wet concrete, you need roughly 1.52 to 1.54m³ of dry material.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left font-bold py-6">How much volume does one 50kg cement bag occupy?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  In standard civil engineering, one 50kg bag of OPC (Ordinary Portland Cement) has a volume of approximately <strong>0.0347 cubic meters</strong> (or 1.226 cubic feet).
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>
        </div>
      </div>
    </div>
  );
}
