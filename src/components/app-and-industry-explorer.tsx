'use client';

import { useMemo, useState } from 'react';
import type { App, Industry } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DynamicIcon } from './dynamic-icon';
import { Search } from 'lucide-react';
import AiLayoutSuggester from './ai-layout-suggester';
import Link from 'next/link';

interface AppAndIndustryExplorerProps {
  apps: App[];
  industries: Industry[];
}

export default function AppAndIndustryExplorer({ apps, industries }: AppAndIndustryExplorerProps) {
  const [appSearch, setAppSearch] = useState('');
  const [industrySearch, setIndustrySearch] = useState('');

  const filteredApps = useMemo(() => {
    return apps.filter(
      (app) =>
        app.name.toLowerCase().includes(appSearch.toLowerCase()) ||
        app.description.toLowerCase().includes(appSearch.toLowerCase())
    );
  }, [apps, appSearch]);

  const filteredIndustries = useMemo(() => {
    return industries.filter(
      (industry) =>
        industry.name.toLowerCase().includes(industrySearch.toLowerCase()) ||
        industry.description.toLowerCase().includes(industrySearch.toLowerCase())
    );
  }, [industries, industrySearch]);

  const slugify = (text: string) => text.toLowerCase().replace(/\s+/g, '-');

  return (
    <section id="apps" className="container max-w-screen-2xl py-12 md:py-20">
      <Tabs defaultValue="applications" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="applications">Applications</TabsTrigger>
          <TabsTrigger value="industries">Industries</TabsTrigger>
        </TabsList>
        <TabsContent value="applications" className="mt-6">
          <div className="relative mb-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search for an application..."
              className="pl-10"
              value={appSearch}
              onChange={(e) => setAppSearch(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <div className="md:col-span-2 lg:col-span-3">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredApps.map((app) => (
                  <Link href={`/apps/${slugify(app.name)}`} key={app.name}>
                    <Card
                      className="flex flex-col h-full hover:scale-105 transition-transform duration-300 ease-in-out hover:shadow-lg hover:border-primary/50"
                    >
                      <CardHeader>
                        <DynamicIcon name={app.icon} className="w-8 h-8 text-primary mb-4" />
                        <CardTitle>{app.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <CardDescription>{app.description}</CardDescription>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
            <div className="md:col-span-1 lg:col-span-1">
              <AiLayoutSuggester apps={apps} />
            </div>
          </div>
        </TabsContent>
        <TabsContent value="industries" id="industries" className="mt-6">
          <div className="relative mb-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search for an industry..."
              className="pl-10"
              value={industrySearch}
              onChange={(e) => setIndustrySearch(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredIndustries.map((industry) => (
              <Link href={`/industries/${slugify(industry.name)}`} key={industry.name}>
                <Card
                  className="flex flex-col h-full hover:scale-105 transition-transform duration-300 ease-in-out hover:shadow-lg hover:border-primary/50"
                >
                  <CardHeader>
                    <DynamicIcon name={industry.icon} className="w-8 h-8 text-primary mb-4" />
                    <CardTitle>{industry.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardDescription>{industry.description}</CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
}
