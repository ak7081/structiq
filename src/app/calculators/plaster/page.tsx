
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Layers, Info, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PlasterCalculator() {
  const [area, setArea] = useState<number>(30);
  const [thickness, setThickness] = useState<number>(12); // mm
  const [ratio, setRatio] = useState<number>(4); // 1:4
  const [wastage, setWastage] = useState<number>(20);

  const [results, setResults] = useState({
    cementBags: 0,
    sandVolume: 0,
    totalMortar: 0
  });

  const calculate = () => {
    // Wet volume = area * thickness
    const wetVolume = area * (thickness / 1000);
    // Dry volume = wet volume * 1.33 (shrinkage/void factor)
    const dryVolume = wetVolume * 1.33 * (1 + wastage / 100);
    
    // Sum of ratio = 1 + ratio
    const sumRatio = 1 + ratio;
    const cementVol = dryVolume / sumRatio;
    const sandVol = cementVol * ratio;
    
    // 1 bag = 0.0347 m3
    const bags = cementVol / 0.0347;

    setResults({
      cementBags: Number(bags.toFixed(2)),
      sandVolume: Number(sandVol.toFixed(3)),
      totalMortar: Number(dryVolume.toFixed(3))
    });
  };

  useEffect(() => {
    calculate();
  }, [area, thickness, ratio, wastage]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-primary rounded-xl text-primary-foreground">
            <Layers className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-primary">Plaster Calculator</h1>
            <p className="text-muted-foreground">Estimate cement and sand for internal/external plastering.</p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <Card className="lg:col-span-3 border-border shadow-sm">
            <CardHeader>
              <CardTitle>Wall Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="area">Wall Area (m²)</Label>
                  <Input id="area" type="number" value={area} onChange={(e) => setArea(Number(e.target.value))} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="thick">Thickness (mm)</Label>
                  <Input id="thick" type="number" value={thickness} onChange={(e) => setThickness(Number(e.target.value))} />
                </div>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="ratio">Mix Ratio (1:X) - Enter X</Label>
                  <Input id="ratio" type="number" value={ratio} onChange={(e) => setRatio(Number(e.target.value))} />
                  <p className="text-[10px] text-muted-foreground">Example: 4 for 1:4 mix</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="waste">Wastage (%)</Label>
                  <Input id="waste" type="number" value={wastage} onChange={(e) => setWastage(Number(e.target.value))} />
                </div>
              </div>
              <div className="pt-4 border-t flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Info className="h-4 w-4" />
                  Standard: 12mm for internal, 20mm for external
                </div>
                <Button variant="outline" size="sm" onClick={() => { setArea(30); setThickness(12); setRatio(4); setWastage(20); }}>
                  <RotateCcw className="h-3 w-3 mr-1" /> Reset
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-primary text-primary-foreground border-none shadow-xl">
              <CardHeader>
                <CardTitle className="text-primary-foreground/80 text-lg uppercase tracking-wider font-bold">Materials Needed</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-1">
                  <span className="text-sm opacity-70">Cement Bags</span>
                  <div className="text-5xl font-extrabold">{results.cementBags} Bags</div>
                </div>
                <div className="space-y-1">
                  <span className="text-sm opacity-70">Sand Volume</span>
                  <div className="text-3xl font-extrabold">{results.sandVolume} m³</div>
                </div>
                <div className="pt-4 border-t border-primary-foreground/20 text-xs opacity-70 italic">
                  Calculated with a 1.33 dry-to-wet volume shrinkage factor.
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
