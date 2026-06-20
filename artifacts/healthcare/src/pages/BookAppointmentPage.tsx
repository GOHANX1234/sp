import { useState } from "react";
import { CheckCircle, Calendar, User, Phone, Mail, FileText } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { useListDoctors, useListServices, useCreateAppointment, getListAppointmentsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";

const appointmentSchema = z.object({
  patientName: z.string().min(2, "Name must be at least 2 characters"),
  patientEmail: z.string().email("Please enter a valid email"),
  patientPhone: z.string().min(10, "Please enter a valid phone number"),
  patientAge: z.coerce.number().min(18, "Must be at least 18").max(120, "Please enter a valid age"),
  doctorId: z.coerce.number().min(1, "Please select a doctor"),
  serviceId: z.coerce.number().min(1, "Please select a service"),
  appointmentDate: z.string().min(1, "Please select a date"),
  appointmentTime: z.string().min(1, "Please select a time"),
  notes: z.string().optional(),
});

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

const timeSlots = [
  "8:00 AM", "8:30 AM", "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
];

export default function BookAppointmentPage() {
  const queryClient = useQueryClient();
  const { data: doctors, isLoading: doctorsLoading } = useListDoctors();
  const { data: services, isLoading: servicesLoading } = useListServices();
  const createAppointment = useCreateAppointment();
  const [confirmed, setConfirmed] = useState<{ id: number; date: string; time: string; doctor: string } | null>(null);

  const today = new Date();
  today.setDate(today.getDate() + 1);
  const minDate = today.toISOString().split("T")[0];

  const form = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      patientName: "",
      patientEmail: "",
      patientPhone: "",
      patientAge: undefined,
      doctorId: undefined,
      serviceId: undefined,
      appointmentDate: "",
      appointmentTime: "",
      notes: "",
    },
  });

  function onSubmit(values: AppointmentFormValues) {
    createAppointment.mutate(
      {
        data: {
          ...values,
          patientAge: values.patientAge,
          notes: values.notes ?? "",
        },
      },
      {
        onSuccess: (appt) => {
          const doctor = doctors?.find((d) => d.id === values.doctorId);
          queryClient.invalidateQueries({ queryKey: getListAppointmentsQueryKey() });
          setConfirmed({ id: appt.id, date: appt.appointmentDate, time: appt.appointmentTime, doctor: doctor?.name ?? "Your Doctor" });
        },
      }
    );
  }

  if (confirmed) {
    return (
      <div className="pt-16 lg:pt-20 min-h-screen flex items-center justify-center bg-background">
        <div className="max-w-md w-full mx-auto px-4 text-center py-16">
          <div className="w-20 h-20 rounded-full bg-secondary/15 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-secondary" />
          </div>
          <h2 className="font-serif text-3xl font-semibold text-foreground mb-3">Appointment Confirmed!</h2>
          <p className="text-muted-foreground mb-6">
            Your appointment has been successfully booked. We'll send a confirmation to your email.
          </p>
          <Card className="p-5 text-left mb-8">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Appointment #</span>
                <span className="font-medium text-foreground">#{confirmed.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Doctor</span>
                <span className="font-medium text-foreground">{confirmed.doctor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date</span>
                <span className="font-medium text-foreground">{new Date(confirmed.date).toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Time</span>
                <span className="font-medium text-foreground">{confirmed.time}</span>
              </div>
            </div>
          </Card>
          <div className="flex gap-3 justify-center">
            <Button onClick={() => setConfirmed(null)} variant="outline">Book Another</Button>
            <a href="/"><Button className="bg-primary hover:bg-primary/90">Back to Home</Button></a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 lg:pt-20 min-h-screen">
      <div className="bg-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge className="mb-4 bg-white/15 text-primary-foreground border-white/20">Book Now</Badge>
          <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-white mb-4">Book Your Appointment</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl">Schedule a visit with one of our specialists. Same-week appointments available.</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="p-6 sm:p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <h2 className="font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" /> Patient Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField control={form.control} name="patientName" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl><Input data-testid="input-patient-name" placeholder="John Smith" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="patientAge" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Age</FormLabel>
                      <FormControl><Input data-testid="input-patient-age" type="number" placeholder="45" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="patientEmail" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl><Input data-testid="input-patient-email" type="email" placeholder="you@example.com" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="patientPhone" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl><Input data-testid="input-patient-phone" type="tel" placeholder="(555) 000-0000" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <h2 className="font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" /> Appointment Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField control={form.control} name="doctorId" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Select Doctor</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value?.toString()}>
                        <FormControl>
                          <SelectTrigger data-testid="select-doctor">
                            <SelectValue placeholder={doctorsLoading ? "Loading..." : "Choose a doctor"} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {(doctors ?? []).map((d) => (
                            <SelectItem key={d.id} value={d.id.toString()}>{d.name} — {d.specialty}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="serviceId" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Service Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value?.toString()}>
                        <FormControl>
                          <SelectTrigger data-testid="select-service">
                            <SelectValue placeholder={servicesLoading ? "Loading..." : "Select a service"} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {(services ?? []).map((s) => (
                            <SelectItem key={s.id} value={s.id.toString()}>{s.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="appointmentDate" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preferred Date</FormLabel>
                      <FormControl><Input data-testid="input-appointment-date" type="date" min={minDate} {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="appointmentTime" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preferred Time</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-time">
                            <SelectValue placeholder="Choose a time" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {timeSlots.map((t) => (
                            <SelectItem key={t} value={t}>{t}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <FormField control={form.control} name="notes" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2"><FileText className="w-4 h-4" /> Additional Notes (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        data-testid="textarea-notes"
                        placeholder="Any symptoms, concerns, or information your doctor should know..."
                        className="resize-none"
                        rows={4}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>

              <Button
                data-testid="button-submit-appointment"
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90"
                disabled={createAppointment.isPending}
              >
                {createAppointment.isPending ? "Booking..." : "Confirm Appointment"}
              </Button>

              {createAppointment.isError && (
                <p className="text-destructive text-sm text-center">Failed to book appointment. Please try again or call us at 1-800-555-1234.</p>
              )}
            </form>
          </Form>
        </Card>
      </div>
    </div>
  );
}
