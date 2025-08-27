import Footer from '@/components/layout/footer';
import Header from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function SalesUnicornPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <section className="py-12 md:py-20">
          <div className="container max-w-screen-2xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-primary font-semibold">Sales App</span>
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl font-headline my-4 flex items-center gap-2">
                  Sales Unicorn
                  <Sparkles className="h-10 w-10 text-accent" />
                </h1>
                <p className="text-xl text-foreground/80 mb-6">
                  Magical CRM to grow your customer relationships and track leads. Our intuitive platform helps you manage your pipeline, close deals faster, and build lasting relationships with a touch of magic.
                </p>
                <div className="flex gap-4">
                  <Button size="lg" asChild>
                    <Link href="#">
                      Get Started with Sales Unicorn
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="/request-a-demo">
                      Request a Demo
                    </Link>
                  </Button>
                </div>
              </div>
              <div>
                <Image
                  src="https://picsum.photos/600/400"
                  alt="A magical sales dashboard"
                  width={600}
                  height={400}
                  className="rounded-lg shadow-2xl"
                  data-ai-hint="sales dashboard"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-20 bg-muted/50">
          <div className="container max-w-screen-2xl">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl font-extrabold tracking-tight">Features that Empower Your Sales Team</h2>
              <p className="mt-4 text-lg text-foreground/70">
                Everything you need to turn leads into loyal customers.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <Card>
                <CardHeader>
                  <CardTitle>Lead Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Capture, track, and nurture leads from all your channels in one place.</CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Sales Pipeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Visualize your sales process and identify bottlenecks to improve your win rate.</CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Reporting & Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Get real-time insights into your sales performance with customizable dashboards.</CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
