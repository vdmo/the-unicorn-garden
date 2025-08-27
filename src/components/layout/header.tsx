import Link from 'next/link';
import { UnicornLogo } from '@/components/icons/unicorn-logo';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <UnicornLogo className="h-6 w-6 text-primary" />
            <span className="font-bold sm:inline-block font-headline">
              Unicorn Garden
            </span>
          </Link>
          <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
            <a href="#apps" className="transition-colors hover:text-foreground/80 text-foreground/60">
              Apps
            </a>
            <a href="#industries" className="transition-colors hover:text-foreground/80 text-foreground/60">
              Industries
            </a>
            <a href="#pricing" className="transition-colors hover:text-foreground/80 text-foreground/60">
              Pricing
            </a>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2 md:space-x-4">
          <Button variant="ghost">Log In</Button>
          <Button>
            Get Started
            <Sparkles className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
