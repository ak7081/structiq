
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { BrickWall, Info, RotateCcw, BookOpen, HelpCircle, ArrowRight, Construction } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function BrickCalculator() {
  const [wallLength, setWallLength] = useState<number>(10);
  const [wallHeight, setWallHeight] = useState<number>(3);
  const [brickLength, setBrickLength] = useState<number>(230); // mm
  const [brickHeight, setBrickHeight] = useState<number>(75);  // mm
  const [mortarJoint, setMortarJoint] = useState<number>(10);  // mm
  const [wastage, setWastage] = useState<number>(5);           // %
  
  const [results, setResults] = useState({
    bricks: 0,
    wallArea: 0,
    withWastage: 0
  });

  const calculate = () => {
    const wallArea = wallLength * wallHeight;
    const effectiveL = (brickLength + mortarJoint) / 1000;
    const effectiveH = (brickHeight + mortarJoint) / 1000;
    const brickArea = effectiveL * effectiveH;
    const bricksNeeded = wallArea / brickArea;
    const withWastage = bricksNeeded * (1 + wastage / 100);

    setResults({
      bricks: Math.ceil(bricksNeeded),
      wallArea: Number(wallArea.toFixed(2)),
      withWastage: Math.ceil(withWastage)
    });
  };

  useEffect(() => {
    calculate();
  }, [wallLength, wallHeight, brickLength, brickHeight, mortarJoint, wastage]);

  return (
    <div className="container mx-auto px-4 py-12 space-y-16">
      <div className="max-w-6xl mx-auto">
        {/* Tool Section */}
        <div className="grid gap-8 lg:grid-cols-5 items-start">
          <div className="lg:col-span-3 space-y-8">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary rounded-xl text-primary-foreground">
                <BrickWall className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-4xl font-extrabold text-primary tracking-tight">Brick Quantity Calculator</h1>
                <p className="text-muted-foreground">Professional tool for estimating masonry units for wall construction.</p>
              </div>
            </div>

            <Card className="border-border shadow-sm">
              <CardHeader>
                <CardTitle>Input Parameters</CardTitle>
                <CardDescription>Enter dimensions in meters and millimeters.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="wall-length">Wall Length (m)</Label>
                    <Input id="wall-length" type="number" value={wallLength} onChange={(e) => setWallLength(Number(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="wall-height">Wall Height (m)</Label>
                    <Input id="wall-height" type="number" value={wallHeight} onChange={(e) => setWallHeight(Number(e.target.value))} />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="brick-l">Brick Length (mm)</Label>
                    <Input id="brick-l" type="number" value={brickLength} onChange={(e) => setBrickLength(Number(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="brick-h">Brick Height (mm)</Label>
                    <Input id="brick-h" type="number" value={brickHeight} onChange={(e) => setBrickHeight(Number(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mortar">Mortar Joint (mm)</Label>
                    <Input id="mortar" type="number" value={mortarJoint} onChange={(e) => setMortarJoint(Number(e.target.value))} />
                  </div>
                </div>

                <div className="pt-4 border-t flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Info className="h-4 w-4" />
                    Standard size: 230x110x75mm
                  </div>
                  <Button variant="outline" size="sm" onClick={() => { setWallLength(10); setWallHeight(3); setBrickLength(230); setBrickHeight(75); setMortarJoint(10); }}>
                    <RotateCcw className="h-3 w-3 mr-1" /> Reset
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-primary text-primary-foreground border-none shadow-xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <BrickWall className="h-32 w-32" />
              </div>
              <CardHeader>
                <CardTitle className="text-primary-foreground/80 text-lg">Estimation Result</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-1">
                  <span className="text-sm font-medium opacity-70 uppercase tracking-wider">Total Bricks Required</span>
                  <div className="text-6xl font-extrabold">{results.withWastage.toLocaleString()}</div>
                  <p className="text-xs opacity-60">Including {wastage}% breakage allowance</p>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-primary-foreground/20">
                  <div className="space-y-1">
                    <span className="text-xs opacity-70">Net Area</span>
                    <div className="text-xl font-bold">{results.wallArea} m²</div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs opacity-70">Net Count</span>
                    <div className="text-xl font-bold">{results.bricks}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-widest text-accent">
                  <Construction className="h-4 w-4" /> Related Tools
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/calculators/plaster" className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors border">
                  <span className="text-sm font-medium">Plaster Estimator</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </Link>
                <Link href="/calculators/cement" className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors border">
                  <span className="text-sm font-medium">Cement Bags</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* SEO / Content Section */}
        <div className="mt-24 space-y-16">
          <section>
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <BookOpen className="h-7 w-7 text-accent" /> Mathematical Formula & Methodology
            </h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="p-8 bg-slate-900 rounded-2xl text-white font-mono text-lg overflow-x-auto border border-slate-800 shadow-inner">
                N = (A_wall) / [(L_brick + j) * (H_brick + j)]
              </div>
              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Our algorithm determines the number of bricks by calculating the <strong>effective surface area</strong> of a single brick, which includes half the mortar joint thickness on all sides.
                </p>
                <ul className="grid grid-cols-2 gap-2 text-sm">
                  <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> <strong>N:</strong> Number of Bricks</li>
                  <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> <strong>A:</strong> Total Wall Area</li>
                  <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> <strong>L:</strong> Brick Length</li>
                  <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> <strong>H:</strong> Brick Height</li>
                  <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> <strong>j:</strong> Mortar Joint Size</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="bg-muted/30 p-8 rounded-3xl border">
            <h2 className="text-3xl font-bold mb-8">Step-by-Step Calculation Example</h2>
            <div className="space-y-6 max-w-3xl">
              <div className="flex gap-4">
                <div className="h-8 w-8 shrink-0 rounded-full bg-primary text-white flex items-center justify-center font-bold">1</div>
                <div>
                  <h4 className="font-bold mb-1">Calculate Net Wall Area</h4>
                  <p className="text-muted-foreground text-sm">For a wall 5m long and 3m high: 5m × 3m = 15m².</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="h-8 w-8 shrink-0 rounded-full bg-primary text-white flex items-center justify-center font-bold">2</div>
                <div>
                  <h4 className="font-bold mb-1">Determine Effective Brick Size</h4>
                  <p className="text-muted-foreground text-sm">Standard brick (230x75mm) + 10mm mortar = 240x85mm (0.24m × 0.085m).</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="h-8 w-8 shrink-0 rounded-full bg-primary text-white flex items-center justify-center font-bold">3</div>
                <div>
                  <h4 className="font-bold mb-1">Apply Formula</h4>
                  <p className="text-muted-foreground text-sm">15m² / 0.0204m² = 735.3 bricks. Round up to 736.</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <HelpCircle className="h-7 w-7 text-accent" /> Engineering FAQs
            </h2>
            <Accordion type="single" collapsible className="w-full max-w-4xl border rounded-xl bg-white px-6">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left font-bold py-6">What is the standard wastage factor for masonry?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  In professional civil engineering, a <strong>5% to 10% wastage factor</strong> is typically applied. This accounts for bricks cut at wall edges, breakage during unloading, and on-site handling errors. For complex architectural designs with many curves or openings, consider using 12-15%.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left font-bold py-6">How does mortar joint size impact the brick count?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  Increasing the mortar joint size reduces the total number of bricks required. A standard joint is 10mm (3/8"). Decreasing the joint to 6mm increases the brick count by approximately 5-8% depending on the brick dimensions.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left font-bold py-6">Does this calculator support different bond patterns?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  Our current tool calculates the gross quantity for a standard single-skin running bond. For double-skin walls (9-inch or 230mm thick), simply multiply the final count by two. Patterns like Flemish or English bond may require additional headers which can be modeled by adjusting the wall thickness factor.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>

          <section className="border-l-4 border-accent p-8 bg-accent/5 rounded-r-2xl">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Construction className="h-5 w-5 text-accent" /> Professional Site Note
            </h3>
            <p className="text-muted-foreground leading-relaxed italic">
              "Always cross-verify your site measurements before finalizing orders. For load-bearing walls, ensure that the brick compressive strength meets local ASTM or IS code requirements (typically Class 1 bricks for structural work)." 
              <br /><span className="text-xs font-bold mt-2 block">— StructIQ Engineering Team</span>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
