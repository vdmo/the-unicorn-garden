
'use client';

import { useState } from 'react';
import { useForm, FormProvider, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';

import Footer from '@/components/layout/footer';
import Header from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage, useFormField } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { CheckCircle, PartyPopper, User, Building, ClipboardList, Send } from 'lucide-react';
import { apps } from '@/lib/data';

const contactSchema = z.object({
  fullName: z.string().min(2, { message: 'Full name must be at least 2 characters.' }),
  workEmail: z.string().email({ message: 'Please enter a valid email address.' }),
  phoneNumber: z.string().min(10, { message: 'Please enter a valid phone number.' }),
  companyName: z.string().min(2, { message: 'Company name must be at least 2 characters.' }),
});

const companyDetailsSchema = z.object({
  companySize: z.string().min(1, { message: 'Please select a company size.' }),
  industry: z.string().min(1, { message: 'Please select an industry.' }),
});

const needsSchema = z.object({
  interestedApps: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: 'You have to select at least one app.',
  }),
  challenges: z.string().max(500, { message: 'Please keep your challenges under 500 characters.' }).optional(),
});

const fullSchema = contactSchema.merge(companyDetailsSchema).merge(needsSchema);

type FormValues = z.infer<typeof fullSchema>;

const STEPS = [
  { id: '01', name: 'Contact Info', icon: User, fields: ['fullName', 'workEmail', 'phoneNumber', 'companyName'] },
  { id: '02', name: 'Company Details', icon: Building, fields: ['companySize', 'industry'] },
  { id: '03', name: 'Your Needs', icon: ClipboardList, fields: ['interestedApps', 'challenges'] },
  { id: '04', name: 'Confirmation', icon: PartyPopper, fields: [] },
];

const initialValues: Partial<FormValues> = {
  fullName: '',
  workEmail: '',
  phoneNumber: '',
  companyName: '',
  companySize: '',
  industry: '',
  interestedApps: [],
  challenges: '',
};

export default function RequestDemoPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<FormValues>>(initialValues);

  const methods = useForm<FormValues>({
    resolver: zodResolver(
      currentStep === 0 ? contactSchema : currentStep === 1 ? companyDetailsSchema : needsSchema
    ),
    defaultValues: formData,
    mode: 'onChange',
  });

  const { handleSubmit, trigger, getValues, formState: { isValid } } = methods;

  const processForm: SubmitHandler<FormValues> = (data) => {
    // In a real app, you would send this data to a server.
    console.log('Form Submitted:', data);
    setFormData(prev => ({ ...prev, ...data }));
    // This is the final step, we just show the confirmation
    setCurrentStep(prev => prev + 1); 
  };
  
  const nextStep = async () => {
    const fields = STEPS[currentStep].fields;
    const output = await trigger(fields as any, { shouldFocus: true });
  
    if (!output) return;
    
    setFormData(prev => ({...prev, ...getValues()}))
    setCurrentStep((prev) => prev + 1);
  };
  

  const prevStep = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const progress = ((currentStep + 1) / STEPS.length) * 100;
  const CurrentIcon = STEPS[currentStep].icon;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 py-12 md:py-20">
        <div className="container max-w-screen-md">
          <Card className="shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl md:text-3xl">
                <CurrentIcon className="h-8 w-8 text-primary" />
                Request a Personalized Demo
              </CardTitle>
              <CardDescription>
                Let&apos;s discover how Unicorn Garden can magically transform your business.
              </CardDescription>
              <Progress value={progress} className="mt-4" />
            </CardHeader>

            <FormProvider {...methods}>
              <form onSubmit={handleSubmit(processForm)}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CardContent className="space-y-6">
                      {currentStep === 0 && (
                        <>
                          <FormField name="fullName" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name</FormLabel>
                              <FormControl><Input placeholder="Jane Doe" {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField name="workEmail" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Work Email</FormLabel>
                              <FormControl><Input placeholder="jane.doe@example.com" {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField name="phoneNumber" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number</FormLabel>
                              <FormControl><Input placeholder="(123) 456-7890" {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField name="companyName" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Company Name</FormLabel>
                              <FormControl><Input placeholder="Acme Inc." {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </>
                      )}

                      {currentStep === 1 && (
                        <>
                          <FormField name="companySize" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Company Size</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue placeholder="Select a size" /></SelectTrigger></FormControl>
                                <SelectContent>
                                  <SelectItem value="1-10">1-10 employees</SelectItem>
                                  <SelectItem value="11-50">11-50 employees</SelectItem>
                                  <SelectItem value="51-200">51-200 employees</SelectItem>
                                  <SelectItem value="201-1000">201-1000 employees</SelectItem>
                                  <SelectItem value="1000+">1000+ employees</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField name="industry" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Industry</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue placeholder="Select an industry" /></SelectTrigger></FormControl>
                                <SelectContent>
                                  <SelectItem value="tech">Technology</SelectItem>
                                  <SelectItem value="retail">Retail</SelectItem>
                                  <SelectItem value="manufacturing">Manufacturing</SelectItem>
                                  <SelectItem value="services">Professional Services</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </>
                      )}

                      {currentStep === 2 && (
                        <>
                          <FormField
                            control={methods.control}
                            name="interestedApps"
                            render={() => (
                              <FormItem>
                                <div className="mb-4">
                                  <FormLabel className="text-base">Which apps are you interested in?</FormLabel>
                                  <FormDescription>Select all that apply.</FormDescription>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                {apps.map((item) => (
                                  <FormField
                                    key={item.name}
                                    control={methods.control}
                                    name="interestedApps"
                                    render={({ field }) => {
                                      return (
                                        <FormItem
                                          key={item.name}
                                          className="flex flex-row items-start space-x-3 space-y-0"
                                        >
                                          <FormControl>
                                            <Checkbox
                                              checked={field.value?.includes(item.name)}
                                              onCheckedChange={(checked) => {
                                                return checked
                                                  ? field.onChange([...(field.value || []), item.name])
                                                  : field.onChange(
                                                      field.value?.filter(
                                                        (value) => value !== item.name
                                                      )
                                                    )
                                              }}
                                            />
                                          </FormControl>
                                          <FormLabel className="font-normal">{item.name}</FormLabel>
                                        </FormItem>
                                      )
                                    }}
                                  />
                                ))}
                                </div>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField name="challenges" render={({ field }) => (
                            <FormItem>
                              <FormLabel>What are your biggest business challenges right now?</FormLabel>
                              <FormControl><Textarea placeholder="e.g., Managing leads, tracking inventory, project profitability..." {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </>
                      )}

                      {currentStep === 3 && (
                        <div className="text-center py-8">
                          <PartyPopper className="h-16 w-16 text-accent mx-auto mb-4" />
                          <h2 className="text-2xl font-bold">Thank You, {formData.fullName}!</h2>
                          <p className="text-muted-foreground mt-2">Your demo request has been received. Our magical team will review your information and get back to you within 24 hours to schedule your personalized demo.</p>
                          <div className="mt-6 text-left bg-muted/50 p-4 rounded-lg text-sm">
                            <h3 className="font-semibold mb-2">Summary of your request:</h3>
                            <p><strong>Email:</strong> {formData.workEmail}</p>
                            <p><strong>Company:</strong> {formData.companyName}</p>
                            <p><strong>Interested Apps:</strong> {formData.interestedApps?.join(', ')}</p>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </motion.div>
                </AnimatePresence>

                <CardFooter className="flex justify-between">
                  {currentStep > 0 && currentStep < STEPS.length -1 && (
                    <Button type="button" variant="outline" onClick={prevStep}>
                      Back
                    </Button>
                  )}
                  <div />
                  {currentStep < STEPS.length - 2 && (
                    <Button type="button" onClick={nextStep}>
                      Next
                    </Button>
                  )}
                  {currentStep === STEPS.length - 2 && (
                    <Button type="submit">
                      Submit Request <Send className="ml-2 h-4 w-4" />
                    </Button>
                  )}
                </CardFooter>
              </form>
            </FormProvider>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
