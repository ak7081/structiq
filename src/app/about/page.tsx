import Image from "next/image";
import { Building2, ShieldCheck, Zap, Globe, BadgeCheck, Scale } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="w-full selection:bg-primary/10">
      <section className="bg-primary text-primary-foreground py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">Built by Engineers, <br />for Engineers.</h1>
          <p className="max-w-2xl mx-auto text-lg text-primary-foreground/80 leading-relaxed font-medium">
            StructIQ is dedicated to providing the global construction community with the most reliable, precise, and accessible engineering tools ever built for the web.
          </p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
               <Image 
                src="https://picsum.photos/seed/engineer-about-premium/800/600" 
                alt="Engineering Professional at Work" 
                width={800} 
                height={600}
                className="rounded-3xl shadow-2xl"
                data-ai-hint="engineer construction"
              />
              <div className="absolute -bottom-6 -right-6 bg-accent p-8 rounded-2xl shadow-xl hidden md:block">
                <BadgeCheck className="h-10 w-10 text-white mb-2" />
                <span className="block text-xl font-bold text-white uppercase tracking-widest">Industry Standard</span>
                <span className="text-white/80 text-sm font-medium">Verified Calculation Logic</span>
              </div>
            </div>
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-primary">Our Mission</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                StructIQ was born out of a critical observation: engineering software is often clunky, expensive, and tied to specific workstations. We believed that critical site calculations should be available to everyone, everywhere, without compromising on technical precision.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex gap-4">
                  <div className="h-10 w-10 shrink-0 bg-primary/10 rounded-lg flex items-center justify-center text-primary border border-primary/20">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold">Verified Accuracy</h4>
                    <p className="text-sm text-muted-foreground">Rigorous testing against ASTM and IS codes.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-10 w-10 shrink-0 bg-primary/10 rounded-lg flex items-center justify-center text-primary border border-primary/20">
                    <Zap className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold">Instant Compute</h4>
                    <p className="text-sm text-muted-foreground">Cloud-native tools optimized for site usage.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-10 w-10 shrink-0 bg-primary/10 rounded-lg flex items-center justify-center text-primary border border-primary/20">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold">Universal Reach</h4>
                    <p className="text-sm text-muted-foreground">Dynamic Metric and Imperial unit support.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-10 w-10 shrink-0 bg-primary/10 rounded-lg flex items-center justify-center text-primary border border-primary/20">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold">Structural Grade</h4>
                    <p className="text-sm text-muted-foreground">Built for professional civil engineering teams.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50 border-t">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <Scale className="h-12 w-12 text-accent mx-auto" />
            <h2 className="text-3xl font-bold">Uncompromising Quality</h2>
            <p className="text-muted-foreground text-lg">
              Every formula on StructIQ is vetted by a team of professional civil engineers. We don't just provide numbers; we provide the mathematical framework that builders can trust with their structural integrity.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
