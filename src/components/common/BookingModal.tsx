import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { SERVICES } from '../../constants';
import { CheckCircle2, Phone, Mail, Building, User, ChevronRight } from 'lucide-react';

const bookingSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid corporate email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  companyName: z.string().min(2, 'Company name must be at least 2 characters'),
  service: z.string().min(1, 'Please select a service'),
  notes: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export const BookingModal: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const isOpen = searchParams.get('book') === 'true';
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      companyName: '',
      service: '',
      notes: '',
    },
  });

  const selectedService = watch('service');

  const handleClose = () => {
    const params = new URLSearchParams(searchParams);
    params.delete('book');
    setSearchParams(params);
    // Reset state after transition
    setTimeout(() => {
      setIsSubmitted(false);
      reset();
    }, 200);
  };

  const onSubmit = async (data: BookingFormValues) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setIsSubmitted(true);
    console.log('Consultation Booked:', data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) handleClose(); }}>
      <DialogContent className="sm:max-w-lg p-0 overflow-hidden bg-white/98 backdrop-blur-lg border border-slate-200 shadow-2xl">
        <DialogHeader className="p-6 bg-slate-900 text-white relative">
          <div className="absolute top-4 left-6 px-2.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-widest bg-teal-500/20 text-teal-400 border border-teal-500/30">
            Advisory Call
          </div>
          <DialogTitle className="text-2xl font-bold tracking-tight mt-3">Book a Discovery Consultation</DialogTitle>
          <DialogDescription className="text-slate-300 text-xs mt-1">
            Establish a roadmap with our senior advisory partners. Let&apos;s evaluate your financial structure.
          </DialogDescription>
        </DialogHeader>

        {isSubmitted ? (
          <div className="p-8 text-center flex flex-col items-center">
            <div className="h-16 w-16 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="h-10 w-10 animate-bounce" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">Consultation Scheduled</h3>
            <p className="text-sm text-slate-500 max-w-sm mt-2">
              Thank you for scheduling a session. A senior advisor from our team will email you a calendar invite and diagnostic questionnaire in the next few hours.
            </p>
            <Button onClick={handleClose} className="mt-6 bg-slate-900 hover:bg-slate-800 text-white font-medium px-6">
              Close Window
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="fullName" className="text-xs font-semibold text-slate-700">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <Input
                    id="fullName"
                    placeholder="Enter name"
                    className="pl-9 h-10 border-slate-200 focus:border-teal-500"
                    {...register('fullName')}
                  />
                </div>
                {errors.fullName && <p className="text-[11px] text-red-500 font-medium">{errors.fullName.message}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="companyName" className="text-xs font-semibold text-slate-700">Company Name</Label>
                <div className="relative">
                  <Building className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <Input
                    id="companyName"
                    placeholder="e.g. Acme Corp"
                    className="pl-9 h-10 border-slate-200 focus:border-teal-500"
                    {...register('companyName')}
                  />
                </div>
                {errors.companyName && <p className="text-[11px] text-red-500 font-medium">{errors.companyName.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-xs font-semibold text-slate-700">Corporate Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    className="pl-9 h-10 border-slate-200 focus:border-teal-500"
                    {...register('email')}
                  />
                </div>
                {errors.email && <p className="text-[11px] text-red-500 font-medium">{errors.email.message}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="phone" className="text-xs font-semibold text-slate-700">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <Input
                    id="phone"
                    placeholder="+91 XXXXX XXXXX"
                    className="pl-9 h-10 border-slate-200 focus:border-teal-500"
                    {...register('phone')}
                  />
                </div>
                {errors.phone && <p className="text-[11px] text-red-500 font-medium">{errors.phone.message}</p>}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="service" className="text-xs font-semibold text-slate-700">Service Needed</Label>
              <Select
                value={selectedService}
                onValueChange={(val) => setValue('service', val, { shouldValidate: true })}
              >
                <SelectTrigger id="service" className="h-10 border-slate-200">
                  <SelectValue placeholder="Select primary financial need" />
                </SelectTrigger>
                <SelectContent className="bg-white border-slate-200">
                  {SERVICES.map((s) => (
                    <SelectItem key={s.id} value={s.id} className="focus:bg-slate-50 cursor-pointer">
                      {s.title}
                    </SelectItem>
                  ))}
                  <SelectItem value="other" className="focus:bg-slate-50 cursor-pointer">Other Advisory Need</SelectItem>
                </SelectContent>
              </Select>
              {errors.service && <p className="text-[11px] text-red-500 font-medium">{errors.service.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="notes" className="text-xs font-semibold text-slate-700">Brief Context / Details</Label>
              <textarea
                id="notes"
                placeholder="What challenges or financial objectives can we address?"
                rows={3}
                className="w-full text-sm p-3 rounded-lg border border-slate-200 bg-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                {...register('notes')}
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:justify-end">
              <Button type="button" variant="ghost" onClick={handleClose} className="h-10">
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading} className="bg-teal-600 hover:bg-teal-700 text-white font-semibold h-10 px-6 gap-2">
                {isLoading ? (
                  <span className="flex items-center gap-1.5">
                    <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    Scheduling...
                  </span>
                ) : (
                  <>
                    Confirm Schedule
                    <ChevronRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};
