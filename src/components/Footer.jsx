import { Flame, Instagram, Twitter, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-background border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-full bg-primary text-primary-foreground"><Flame className="size-5" /></div>
            <span className="text-2xl font-display tracking-wider">burger<span className="text-primary">Ready</span></span>
          </div>
          <p className="mt-4 text-muted-foreground max-w-sm">Handcrafted burgers, flame-grilled and delivered hot to your door. Order online and taste the difference.</p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Twitter, Facebook].map((I, i) => (
              <a key={i} href="#" aria-label="Social" className="size-10 rounded-full bg-secondary inline-flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <I className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display text-lg tracking-wide mb-3">Visit</h4>
          <p className="text-sm text-muted-foreground">221 Grill Street<br />Foodie District, CA 90210</p>
          <p className="mt-3 text-sm text-muted-foreground">Open daily<br />11:00 AM – 11:00 PM</p>
        </div>
        <div>
          <h4 className="font-display text-lg tracking-wide mb-3">Get In Touch</h4>
          <p className="text-sm text-muted-foreground">hello@burgerready.com<br />+1 (555) 123-BURG</p>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} burgerReady. All rights reserved.
      </div>
    </footer>
  );
}