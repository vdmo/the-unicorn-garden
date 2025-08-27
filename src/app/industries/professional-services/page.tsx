import Footer from '@/components/layout/footer';
import Header from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { apps } from '@/lib/data';
import Link from 'next/link';
import Image from 'next/image';
import { Briefcase, CheckCircle } from 'lucide-react';
import { DynamicIcon } from '@/components/dynamic-icon';

export default function ProfessionalServicesPage() {
  const serviceApps = apps.filter(app => ['Sales', 'Services', 'Finance'].includes(app.category));

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <section className="py-12 md:py-20">
          <div className="container max-w-screen-2xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-primary font-semibold">Industry Solution</span>
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl font-headline my-4 flex items-center gap-2">
                  Professional Services
                  <Briefcase className="h-10 w-10 text-accent" />
                </h1>
                <p className="text-xl text-foreground/80 mb-6">
                  Manage projects, bill time, and track profitability for your firm. Our suite of apps provides an integrated solution to streamline your operations, from client acquisition to project delivery and invoicing.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>End-to-end project management</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Accurate time tracking and billing</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Integrated accounting and financial reporting</span>
                  </li>
                </ul>
                <Button size="lg" asChild>
                  <Link href="#">
                    Optimize Your Service Business
                  </Link>
                </Button>
              </div>
              <div>
                <Image
                  src="https://picsum.photos/600/400"
                  alt="Professional services team collaborating"
                  width={600}
                  height={400}
                  className="rounded-lg shadow-2xl"
                  data-ai-hint="team collaboration"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-20 bg-muted/50">
          <div className="container max-w-screen-2xl">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl font-extrabold tracking-tight">Recommended Apps for Professional Services</h2>
              <p className="mt-4 text-lg text-foreground/70">
                A selection of our most popular apps to help you run your services business efficiently.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              {serviceApps.map((app) => (
                <Link href={`/apps/${app.name.toLowerCase().replace(/\s+/g, '-')}`} key={app.name}>
                  <Card className="h-full flex flex-col hover:scale-105 transition-transform duration-300 ease-in-out hover:shadow-lg hover:border-primary/50">
                    <CardHeader className="flex-row items-center gap-4">
                      <DynamicIcon name={app.icon} className="w-8 h-8 text-primary" />
                      <CardTitle>{app.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-muted-foreground">{app.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
