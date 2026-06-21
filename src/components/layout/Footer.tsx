import Link from "next/link";
import { Construction, Mail, ShieldCheck, Globe, Linkedin, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t bg-slate-50 py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
                <Construction className="h-5 w-5" />
              </div>
              <span className="font-headline text-2xl font-black tracking-tighter text-slate-900">
                STRUCT<span className="text-accent">IQ</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              Empowering civil engineers and construction professionals with high-precision estimation tools for the global built environment.
            </p>
            <div className="flex items-center gap-4 text-slate-400">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-widest">ASTM & IS Verified</span>
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-black uppercase tracking-widest text-slate-900">Platform</h4>
            <ul className="space-y-4 text-sm font-bold text-slate-500">
              <li><Link href="/calculators" className="hover:text-primary transition-colors">All Calculators</Link></li>
              <li><Link href="/calculators/brick" className="hover:text-primary transition-colors">Brick Estimator</Link></li>
              <li><Link href="/calculators/concrete" className="hover:text-primary transition-colors">Concrete Analysis</Link></li>
              <li><Link href="/resources" className="hover:text-primary transition-colors">Technical Library</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-black uppercase tracking-widest text-slate-900">Company</h4>
            <ul className="space-y-4 text-sm font-bold text-slate-500">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Support</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-black uppercase tracking-widest text-slate-900">Contact & Social</h4>
            <div className="space-y-4 text-sm font-bold text-slate-500">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <Link href="mailto:support@structiq.pro" className="hover:text-primary">support@structiq.pro</Link>
              </div>
              <div className="flex items-center gap-4 pt-2">
                <Link href="#" className="h-10 w-10 rounded-lg bg-white border flex items-center justify-center hover:text-primary transition-colors">
                  <Linkedin className="h-5 w-5" />
                </Link>
                <Link href="#" className="h-10 w-10 rounded-lg bg-white border flex items-center justify-center hover:text-primary transition-colors">
                  <Facebook className="h-5 w-5" />
                </Link>
              </div>
              <div className="pt-4">
                <p className="text-xs font-medium italic text-slate-400 leading-relaxed">
                  Join our professional community of structural consultants and builders.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t pt-8 text-center text-xs text-slate-400 font-bold uppercase tracking-widest">
          <p>© {new Date().getFullYear()} STRUCTIQ ENGINEERING SOLUTIONS. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  );
}
