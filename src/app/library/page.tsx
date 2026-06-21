
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, FileText, Scale } from "lucide-react";

export default function FormulaLibrary() {
  const formulas = [
    {
      title: "Brickwork Formula",
      math: "N = (A_wall) / (L_brick + t_mortar) * (H_brick + t_mortar)",
      expl: "Where A_wall is total wall area, L_brick and H_brick are brick dimensions, and t_mortar is the mortar thickness.",
      use: "Used to determine material ordering for masonry projects."
    },
    {
      title: "Concrete Volume (Rectangular)",
      math: "V = L × W × D",
      expl: "Basic volume calculation for slabs and foundations. Volume equals length times width times depth.",
      use: "Essential for ordering ready-mix concrete."
    },
    {
      title: "Steel Weight Calculation",
      math: "W = (D² / 162.2) × L",
      expl: "D is the diameter in millimeters, L is the total length in meters. Result is in Kilograms.",
      use: "Calculation of reinforcement steel mass for structural procurement."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h1 className="font-headline text-4xl font-extrabold text-primary mb-4 flex items-center gap-3">
            <BookOpen className="h-10 w-10 text-accent" /> Engineering Formula Library
          </h1>
          <p className="text-lg text-muted-foreground">
            A comprehensive reference for the methodologies and mathematical standards used across our platform.
          </p>
        </div>

        <div className="grid gap-8">
          {formulas.map((item, idx) => (
            <Card key={idx} className="border-l-4 border-l-primary">
              <CardHeader>
                <div className="flex items-center gap-2 text-accent mb-2">
                  <FileText className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">Reference Code: LIB-0{idx + 1}</span>
                </div>
                <CardTitle className="text-2xl font-bold">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-6 bg-secondary/50 rounded-xl font-mono text-xl text-primary border border-primary/5">
                  {item.math}
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-bold text-sm uppercase text-muted-foreground mb-2">Explanation</h4>
                    <p className="text-muted-foreground leading-relaxed">{item.expl}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm uppercase text-muted-foreground mb-2">Application</h4>
                    <p className="text-muted-foreground leading-relaxed">{item.use}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 p-8 bg-primary rounded-2xl text-primary-foreground flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-2">Need a Custom Calculation?</h3>
            <p className="text-primary-foreground/70">Our engineering team is constantly expanding our library of tools.</p>
          </div>
          <button className="px-8 py-3 bg-accent text-white font-bold rounded-xl hover:bg-accent/90 transition-colors">
            Request a Feature
          </button>
        </div>
      </div>
    </div>
  );
}
