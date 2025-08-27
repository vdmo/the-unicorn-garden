import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ChevronRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-foreground">
      <Image
        alt="A magical unicorn landscape"
        src="/unicorn.webp"
        fill
        className="object-cover"
        priority
        data-ai-hint="unicorn magical"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/10 to-transparent" />
      
      <div className="relative z-10 text-center md:text-left px-4 container max-w-screen-2xl">
        <div className="max-w-2xl">
          <div className="inline-block bg-accent/20 text-accent-foreground px-4 py-1 rounded-full text-sm font-semibold mb-4 border border-accent">
            An alternative to Odoo.com
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-6xl font-headline flex items-center gap-2 justify-center md:justify-start">
            Unicorn Garden
            <Sparkles className="h-10 w-10 text-accent hidden md:block" />
          </h1>
          <p className="mt-4 text-xl text-foreground/80">
            A refreshingly unique perspective on managing your business. Ditch the old and embrace the magical.
          </p>
          <div className="mt-8 flex gap-4 justify-center md:justify-start">
            <Button size="lg" asChild>
              <a href="#apps">
                Explore Apps <ChevronRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
