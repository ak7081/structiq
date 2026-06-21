"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Droplets, Info, RotateCcw, BookOpen, HelpCircle, ArrowRight, Construction } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function WaterTankCalculator() {
  const [length, setLength] = useState<number>(2);
  const [width, setWidth] = useState<number>(2);
  const [height, setHeight] = useState<number>(1.5);

  const [results, setResults] = useState({
    m3: 0,
    liters: 0
  });

  const calculate = () => {
    const volumeM3 = length * width * height;
    const volumeLiters = volumeM3 * 1000;

    setResults({
      m3: Number(volumeM3.toFixed(2)),
      liters: Math.round(volumeLiters)
    });
  };

  useEffect(() => {
    calculate();
  }, [length, width, height]);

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
                <h1 className="text-4xl font-extrabold text-primary tracking-tight">Water Tank Capacity</h1>
                <p className="text-muted-foreground">Hydraulic engineering tool for storage volume analysis.</p>
              </div>
            </div>

            <Card className="border-border shadow-sm">
              <CardHeader>
                <CardTitle>Internal Tank Dimensions</CardTitle>
                <CardDescription>Enter the internal length, width, and height in meters.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="len">Length (m)</Label>
                    <Input id="len" type="number" step="0.1" value={length} onChange={(e) => setLength(Number(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="wid">Width (m)</Label>
                    <Input id="wid" type="number" step="0.1" value={width} onChange={(e) => setWidth(Number(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hei">Height (m)</Label>
                    <Input id="hei" type="number" step="0.1" value={height} onChange={(e) => setHeight(Number(e.target.value))} />
                  </div>
                </div>
                <div className="pt-4 border-t flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Info className="h-4 w-4" />
                    1 Cubic Meter = 1000 Liters
                  </div>
                  <Button variant="outline" size="sm" onClick={() => { setLength(2); setWidth(2); setHeight(1.5); }}>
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
                <CardTitle className="text-primary-foreground/80 text-lg uppercase tracking-wider font-bold">Total Capacity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-1">
                  <span className="text-sm opacity-70">Storage in Liters</span>
                  <div className="text-6xl font-extrabold">{results.liters.toLocaleString()} L</div>
                </div>
                <div className="pt-4 border-t border-primary-foreground/20">
                  <div className="flex justify-between text-sm">
                    <span className="opacity-70">Volume in m³:</span>
                    <span className="font-bold">{results.m3} m³</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-24 space-y-16">
          <section>
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <BookOpen className="h-7 w-7 text-accent" /> Storage Mathematics
            </h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="p-8 bg-slate-900 rounded-2xl text-white font-mono text-xl overflow-x-auto border border-slate-800 shadow-inner text-center">
                V = L × W × H
                <br />
                Liters = V × 1000
              </div>
              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  For rectangular tanks, volume is the product of internal dimensions. For overhead tanks, ensure you subtract the wall and slab thickness from external measurements to get the <strong>net storage capacity</strong>.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <HelpCircle className="h-7 w-7 text-accent" /> Plumbing FAQ
            </h2>
            <Accordion type="single" collapsible className="w-full max-w-4xl border rounded-xl bg-white px-6">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left font-bold py-6">What is the standard water requirement per person per day?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  In residential planning (IS 1172), a standard requirement of <strong>135 to 150 liters per head per day (lpcd)</strong> is used for full flushing systems. For a family of five, a tank of 750-1000L is typically recommended for 24-hour storage.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left font-bold py-6">Why should I calculate internal instead of external volume?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  Water is contained by the inner surfaces. External measurements include the thickness of concrete walls (typically 150mm - 230mm) and waterproofing layers, which do not contribute to storage capacity.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>
        </div>
      </div>
    </div>
  );
}
