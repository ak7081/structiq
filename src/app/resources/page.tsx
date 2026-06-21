
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Ruler, 
  BookOpen, 
  Droplets, 
  Orbit as Rebar, 
  BrickWall, 
  Scale,
  FileText,
  Info
} from "lucide-react";

export default function ResourcesPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center lg:text-left space-y-4">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary border border-primary/20">
            <BookOpen className="h-4 w-4 mr-2" />
            Engineering Knowledge Base
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-primary lg:text-5xl">Professional Resources</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            A centralized repository of engineering standards, conversion factors, and structural references used in modern construction.
          </p>
        </div>

        <Tabs defaultValue="conversion" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 h-auto p-1 bg-muted/50 rounded-xl mb-8">
            <TabsTrigger value="conversion" className="py-3 rounded-lg"><Ruler className="h-4 w-4 mr-2" /> Conversions</TabsTrigger>
            <TabsTrigger value="formulas" className="py-3 rounded-lg"><FileText className="h-4 w-4 mr-2" /> Formulas</TabsTrigger>
            <TabsTrigger value="concrete" className="py-3 rounded-lg"><Droplets className="h-4 w-4 mr-2" /> Concrete</TabsTrigger>
            <TabsTrigger value="steel" className="py-3 rounded-lg"><Rebar className="h-4 w-4 mr-2" /> Steel</TabsTrigger>
            <TabsTrigger value="brickwork" className="py-3 rounded-lg"><BrickWall className="h-4 w-4 mr-2" /> Brickwork</TabsTrigger>
          </TabsList>

          {/* Unit Conversion Tables */}
          <TabsContent value="conversion">
            <Card className="border-border shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scale className="h-5 w-5 text-accent" />
                  Unit Conversion Reference
                </CardTitle>
                <CardDescription>Commonly used conversion factors between Metric and Imperial systems.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="font-bold text-sm uppercase tracking-widest text-primary">Length & Area</h3>
                    <Table className="border rounded-lg">
                      <TableHeader className="bg-muted/50">
                        <TableRow>
                          <TableHead>From</TableHead>
                          <TableHead>To</TableHead>
                          <TableHead className="text-right">Multiply By</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow><TableCell>Meters</TableCell><TableCell>Feet</TableCell><TableCell className="text-right font-mono">3.2808</TableCell></TableRow>
                        <TableRow><TableCell>Inches</TableCell><TableCell>Millimeters</TableCell><TableCell className="text-right font-mono">25.4</TableCell></TableRow>
                        <TableRow><TableCell>Sq. Meters</TableCell><TableCell>Sq. Feet</TableCell><TableCell className="text-right font-mono">10.7639</TableCell></TableRow>
                        <TableRow><TableCell>Sq. Feet</TableCell><TableCell>Sq. Meters</TableCell><TableCell className="text-right font-mono">0.0929</TableCell></TableRow>
                      </TableBody>
                    </Table>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-bold text-sm uppercase tracking-widest text-primary">Volume & Weight</h3>
                    <Table className="border rounded-lg">
                      <TableHeader className="bg-muted/50">
                        <TableRow>
                          <TableHead>From</TableHead>
                          <TableHead>To</TableHead>
                          <TableHead className="text-right">Multiply By</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow><TableCell>Cu. Meters</TableCell><TableCell>Cu. Feet</TableCell><TableCell className="text-right font-mono">35.3147</TableCell></TableRow>
                        <TableRow><TableCell>Liters</TableCell><TableCell>US Gallons</TableCell><TableCell className="text-right font-mono">0.2642</TableCell></TableRow>
                        <TableRow><TableCell>Kilograms</TableCell><TableCell>Pounds (lb)</TableCell><TableCell className="text-right font-mono">2.2046</TableCell></TableRow>
                        <TableRow><TableCell>Metric Tons</TableCell><TableCell>Short Tons</TableCell><TableCell className="text-right font-mono">1.1023</TableCell></TableRow>
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Civil Engineering Formulas */}
          <TabsContent value="formulas">
            <div className="grid gap-6 md:grid-cols-2">
              {[
                {
                  title: "Rectangular Area",
                  formula: "A = L × W",
                  desc: "Basic area calculation for rectangular surfaces."
                },
                {
                  title: "Circular Area",
                  formula: "A = π × r²",
                  desc: "Used for column sections and pipe areas."
                },
                {
                  title: "Slab Volume",
                  formula: "V = L × W × t",
                  desc: "Volume of a slab where t is thickness."
                },
                {
                  title: "Cylinder Volume",
                  formula: "V = π × r² × h",
                  desc: "Volume of circular columns or water tanks."
                },
                {
                  title: "Trapezoidal Footing",
                  formula: "V = (h/3) × [A1 + A2 + √(A1 × A2)]",
                  desc: "Volume for combined or trapezoidal foundations."
                },
                {
                  title: "Rebar Weight (kg/m)",
                  formula: "W = D² / 162.2",
                  desc: "Mass per unit length for mild steel reinforcement bars."
                }
              ].map((f, i) => (
                <Card key={i} className="border-border">
                  <CardHeader>
                    <CardTitle className="text-lg">{f.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-4 bg-slate-900 rounded-lg text-primary text-xl font-mono text-center">
                      {f.formula}
                    </div>
                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Concrete Mix Guide */}
          <TabsContent value="concrete">
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Concrete Mix Ratio Guide (IS 456)</CardTitle>
                <CardDescription>Nominal mix proportions for different grades of concrete.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table className="border">
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead>Grade</TableHead>
                      <TableHead>Mix Proportion (C:S:A)</TableHead>
                      <TableHead>Characteristic Strength</TableHead>
                      <TableHead>Typical Usage</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-bold">M5</TableCell>
                      <TableCell>1 : 5 : 10</TableCell>
                      <TableCell>5 N/mm²</TableCell>
                      <TableCell>PCC, Foundations</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-bold">M10</TableCell>
                      <TableCell>1 : 3 : 6</TableCell>
                      <TableCell>10 N/mm²</TableCell>
                      <TableCell>Leveling Course</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-bold">M15</TableCell>
                      <TableCell>1 : 2 : 4</TableCell>
                      <TableCell>15 N/mm²</TableCell>
                      <TableCell>Flooring, Simple RCC</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-bold">M20</TableCell>
                      <TableCell>1 : 1.5 : 3</TableCell>
                      <TableCell>20 N/mm²</TableCell>
                      <TableCell>Slabs, Beams, Columns</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-bold">M25</TableCell>
                      <TableCell>1 : 1 : 2</TableCell>
                      <TableCell>25 N/mm²</TableCell>
                      <TableCell>Heavy Load Structures</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
                <div className="mt-6 flex items-start gap-3 p-4 bg-accent/5 rounded-xl border border-accent/20">
                  <Info className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <p className="text-sm text-muted-foreground italic">
                    Note: Mix ratios are based on dry volume. For wet concrete, a shrinkage factor of 1.54 is typically applied to the sum of dry components.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Steel Weight Reference */}
          <TabsContent value="steel">
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Steel Rebar Weight Table</CardTitle>
                <CardDescription>Unit weights for standard reinforcement bar diameters.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table className="border">
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead>Diameter (mm)</TableHead>
                      <TableHead className="text-center">Weight per Meter (kg/m)</TableHead>
                      <TableHead className="text-center">Weight per Bar (12m)</TableHead>
                      <TableHead className="text-center">Sectional Area (mm²)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[8, 10, 12, 16, 20, 25, 32].map((d) => {
                      const wpm = (d * d) / 162.2;
                      const area = (Math.PI * Math.pow(d, 2)) / 4;
                      return (
                        <TableRow key={d}>
                          <TableCell className="font-bold">{d} mm</TableCell>
                          <TableCell className="text-center font-mono">{wpm.toFixed(3)}</TableCell>
                          <TableCell className="text-center font-mono">{(wpm * 12).toFixed(2)}</TableCell>
                          <TableCell className="text-center font-mono">{area.toFixed(1)}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Brickwork Standards */}
          <TabsContent value="brickwork">
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Masonry Standards & Guides</CardTitle>
                <CardDescription>Technical specifications for standard brickwork construction.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="font-bold flex items-center gap-2"><BrickWall className="h-4 w-4 text-accent" /> Standard Brick Sizes</h4>
                    <Table className="border text-sm">
                      <TableBody>
                        <TableRow><TableCell>Modular Brick</TableCell><TableCell className="text-right">190 x 90 x 90 mm</TableCell></TableRow>
                        <TableRow><TableCell>Standard (Non-modular)</TableCell><TableCell className="text-right">230 x 110 x 75 mm</TableCell></TableRow>
                        <TableRow><TableCell>US Standard</TableCell><TableCell className="text-right">203 x 92 x 57 mm</TableCell></TableRow>
                      </TableBody>
                    </Table>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-bold flex items-center gap-2"><FileText className="h-4 w-4 text-accent" /> Mortar Ratios</h4>
                    <Table className="border text-sm">
                      <TableBody>
                        <TableRow><TableCell>Load Bearing Walls</TableCell><TableCell className="text-right">1 : 3 or 1 : 4</TableCell></TableRow>
                        <TableRow><TableCell>Non-load Bearing</TableCell><TableCell className="text-right">1 : 5 or 1 : 6</TableCell></TableRow>
                        <TableRow><TableCell>Plastering (Internal)</TableCell><TableCell className="text-right">1 : 3 or 1 : 4</TableCell></TableRow>
                      </TableBody>
                    </Table>
                  </div>
                </div>
                <div className="p-6 bg-muted/30 rounded-2xl border">
                  <h4 className="font-bold mb-3">Professional Wastage Allowances</h4>
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="p-4 bg-white rounded-xl border shadow-sm">
                      <div className="text-2xl font-black text-primary">5-10%</div>
                      <div className="text-xs text-muted-foreground uppercase font-bold mt-1">Brick Breakage</div>
                    </div>
                    <div className="p-4 bg-white rounded-xl border shadow-sm">
                      <div className="text-2xl font-black text-primary">15-20%</div>
                      <div className="text-xs text-muted-foreground uppercase font-bold mt-1">Mortar Spillage</div>
                    </div>
                    <div className="p-4 bg-white rounded-xl border shadow-sm">
                      <div className="text-2xl font-black text-primary">12%</div>
                      <div className="text-xs text-muted-foreground uppercase font-bold mt-1">Tile Cutting</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Action Card */}
        <section className="bg-primary p-8 md:p-12 rounded-[2rem] text-primary-foreground relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <BookOpen className="h-48 w-48" />
          </div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl font-bold mb-4">Can't find a specific resource?</h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              We are constantly updating our knowledge base with the latest ASTM, IS, and Eurocode standards. Let us know what technical references you need.
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-3 bg-accent text-white font-bold rounded-xl hover:bg-accent/90 transition-colors">
                Request Reference
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
