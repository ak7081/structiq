"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { LayoutGrid, Info, RotateCcw, BookOpen, HelpCircle, ArrowRight, Construction } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function TileCalculator() {
  const [area, setArea] = useState<number>(20);
  const [tileLength, setTileLength] = useState<number>(600);
  const [tileWidth, setTileWidth] = useState<number>(600);
  const [jointSize, setJointSize] = useState<number>(3);
  const [wastage, setWastage] = useState<number>(10);

  const [results, setResults] = useState({
    tiles: 0,
    tilesWithWastage: 0,
    oneTileArea: 0
  });

  const calculate = () => {
    // Convert mm to m for calculation
    const effectiveL = (tileLength + jointSize) / 1000;
    const effectiveW = (tileWidth + jointSize) / 1000;
    const tileArea = effectiveL * effectiveW;
    const count = area / tileArea;
    const withWastage = count * (1 + wastage / 100);

    setResults({
      tiles: Math.ceil(count),
      tilesWithWastage: Math.ceil(withWastage),
      oneTileArea: Number(tileArea.toFixed(4))
    });
  };

  useEffect(() => {
    calculate();
  }, [area, tileLength, tileWidth, jointSize, wastage]);

  return (
    <div className="container mx-auto px-4 py-12 space-y-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-8 lg:grid-cols-5 items-start">
          <div className="lg:col-span-3 space-y-8">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary rounded-xl text-primary-foreground">
                <LayoutGrid className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-4xl font-extrabold text-primary tracking-tight">Tile Estimator</h1>
                <p className="text-muted-foreground">High-precision calculator for floor and wall finishes.</p>
              </div>
            </div>

            <Card className="border-border shadow-sm">
              <CardHeader>
                <CardTitle>Surface & Tile Details</CardTitle>
                <CardDescription>Enter surface area in m² and tile dimensions in mm.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="area">Total Area to Tile (m²)</Label>
                  <Input id="area" type="number" step="0.1" value={area} onChange={(e) => setArea(Number(e.target.value))} />
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="tl">Tile Length (mm)</Label>
                    <Input id="tl" type="number" value={tileLength} onChange={(e) => setTileLength(Number(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tw">Tile Width (mm)</Label>
                    <Input id="tw" type="number" value={tileWidth} onChange={(e) => setTileWidth(Number(e.target.value))} />
                  </div>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="joint">Joint Size (mm)</Label>
                    <Input id="joint" type="number" value={jointSize} onChange={(e) => setJointSize(Number(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="waste">Wastage Buffer (%)</Label>
                    <Input id="waste" type="number" value={wastage} onChange={(e) => setWastage(Number(e.target.value))} />
                  </div>
                </div>
                <div className="pt-4 border-t flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Info className="h-4 w-4" />
                    Standard size: 600x600mm or 300x300mm
                  </div>
                  <Button variant="outline" size="sm" onClick={() => { setArea(20); setTileLength(600); setTileWidth(600); setJointSize(3); setWastage(10); }}>
                    <RotateCcw className="h-3 w-3 mr-1" /> Reset
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-primary text-primary-foreground border-none shadow-xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <LayoutGrid className="h-32 w-32" />
              </div>
              <CardHeader>
                <CardTitle className="text-primary-foreground/80 text-lg uppercase tracking-wider font-bold">Total Required</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-1">
                  <span className="text-sm opacity-70">Total Tiles (Inc. {wastage}%)</span>
                  <div className="text-6xl font-extrabold">{results.tilesWithWastage}</div>
                  <p className="text-xs opacity-60">Estimated tile boxes depending on package size.</p>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-primary-foreground/20">
                  <div className="space-y-1">
                    <span className="text-xs opacity-70">Net Count</span>
                    <div className="text-xl font-bold">{results.tiles}</div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs opacity-70">Unit Area</span>
                    <div className="text-xl font-bold">{results.oneTileArea} m²</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-24 space-y-16">
          <section>
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <BookOpen className="h-7 w-7 text-accent" /> Tiling Logic
            </h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="p-8 bg-slate-900 rounded-2xl text-white font-mono text-lg overflow-x-auto border border-slate-800 shadow-inner">
                Area_eff = (L + joint) × (W + joint)
                <br />
                N = Area_total / Area_eff
              </div>
              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Our algorithm accounts for the <strong>grout joint width</strong>, which increases the effective area covered by each tile. This prevents over-ordering for large commercial surfaces.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <HelpCircle className="h-7 w-7 text-accent" /> Professional Site Note
            </h2>
            <Accordion type="single" collapsible className="w-full max-w-4xl border rounded-xl bg-white px-6">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left font-bold py-6">What wastage factor should I use for diagonal patterns?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  For standard horizontal/vertical layouts, 10% is sufficient. However, for <strong>diagonal or herringbone patterns</strong>, a wastage factor of 15% to 20% is recommended due to the high volume of triangular corner cuts.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left font-bold py-6">How does joint size affect the calculation?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  While joint size (typically 2mm - 5mm) seems small, over a 500m² project, it can reduce the number of required tiles by several boxes. Always specify the intended joint size for precision.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>
        </div>
      </div>
    </div>
  );
}
