
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Paintbrush, Info, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PaintCalculator() {
  const [area, setArea] = useState<number>(50);
  const [coats, setCoats] = useState<number>(2);
  const [coverage, setCoverage] = useState<number>(10); // m2 per liter
  const [wastage, setWastage] = useState<number>(5);

  const [results, setResults] = useState({
    liters: 0,
    totalArea: 0
  });

  const calculate = () => {
    const totalAreaToPaint = area * coats;
    const litersNeeded = (totalAreaToPaint / coverage) * (1 + wastage / 100);

    setResults({
      liters: Number(litersNeeded.toFixed(2)),
      totalArea: totalAreaToPaint
    });
  };

  useEffect(() => {
    calculate();
  }, [area, coats, coverage, wastage]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-primary rounded-xl text-primary-foreground">
            <Paintbrush className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-primary">Paint Volume Calculator</h1>
            <p className="text-muted-foreground">Estimate paint quantity for walls and ceilings.</p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <Card className="lg:col-span-3 border-border shadow-sm">
            <CardHeader>
              <CardTitle>Application Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="area">Surface Area (m²)</Label>
                <Input id="area" type="number" value={area} onChange={(e) => setArea(Number(e.target.value))} />
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="coats">Number of Coats</Label>
                  <Input id="coats" type="number" value={coats} onChange={(e) => setCoats(Number(e.target.value))} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="coverage">Coverage (m²/Liter)</Label>
                  <Input id="coverage" type="number" value={coverage} onChange={(e) => setCoverage(Number(e.target.value))} />
                </div>
              </div>
              <div className="pt-4 border-t flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Info className="h-4 w-4" />
                  Typical coverage: 8-12 m²/Liter per coat
                </div>
                <Button variant="outline" size="sm" onClick={() => { setArea(50); setCoats(2); setCoverage(10); setWastage(5); }}>
                  <RotateCcw className="h-3 w-3 mr-1" /> Reset
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-primary text-primary-foreground border-none shadow-xl">
              <CardHeader>
                <CardTitle className="text-primary-foreground/80 text-lg uppercase tracking-wider font-bold">Requirement</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-1">
                  <span className="text-sm opacity-70">Total Paint Needed</span>
                  <div className="text-5xl font-extrabold">{results.liters} L</div>
                </div>
                <div className="pt-4 border-t border-primary-foreground/20">
                  <p className="text-sm opacity-70">Total Surface Area (Across all coats): <span className="font-bold text-white">{results.totalArea} m²</span></p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
