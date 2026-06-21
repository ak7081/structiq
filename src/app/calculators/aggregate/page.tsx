
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Mountain, Info, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AggregateCalculator() {
  const [concreteVol, setConcreteVol] = useState<number>(10);
  const [mixC, setMixC] = useState<number>(1);
  const [mixS, setMixS] = useState<number>(2);
  const [mixA, setMixA] = useState<number>(4);
  const [wastage, setWastage] = useState<number>(5);

  const [aggVol, setAggVol] = useState<number>(0);

  const calculate = () => {
    const dryVol = concreteVol * 1.54 * (1 + wastage / 100);
    const sumRatio = mixC + mixS + mixA;
    const aVol = (mixA / sumRatio) * dryVol;
    setAggVol(Number(aVol.toFixed(3)));
  };

  useEffect(() => {
    calculate();
  }, [concreteVol, mixC, mixS, mixA, wastage]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-primary rounded-xl text-primary-foreground">
            <Mountain className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-primary">Aggregate Calculator</h1>
            <p className="text-muted-foreground">Compute volume of coarse aggregate for concrete projects.</p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <Card className="lg:col-span-3 border-border shadow-sm">
            <CardHeader>
              <CardTitle>Concrete Specifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="vol">Required Volume (m³)</Label>
                <Input id="vol" type="number" value={concreteVol} onChange={(e) => setConcreteVol(Number(e.target.value))} />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label>Cement</Label>
                  <Input type="number" value={mixC} onChange={(e) => setMixC(Number(e.target.value))} />
                </div>
                <div className="space-y-2">
                  <Label>Sand</Label>
                  <Input type="number" value={mixS} onChange={(e) => setMixS(Number(e.target.value))} />
                </div>
                <div className="space-y-2">
                  <Label>Aggregate</Label>
                  <Input type="number" value={mixA} onChange={(e) => setMixA(Number(e.target.value))} />
                </div>
              </div>
              <div className="pt-4 border-t flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Info className="h-4 w-4" />
                  Calculates bulk dry volume.
                </div>
                <Button variant="outline" size="sm" onClick={() => { setConcreteVol(10); setMixC(1); setMixS(2); setMixA(4); setWastage(5); }}>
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
                  <span className="text-sm opacity-70">Total Aggregate Needed</span>
                  <div className="text-5xl font-extrabold">{aggVol} m³</div>
                  <div className="pt-2 text-xs opacity-60">≈ {(aggVol * 35.31).toFixed(2)} Cubic Feet</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
