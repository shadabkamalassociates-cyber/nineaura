"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, MapPin, Phone, AtSign, Send, CheckCircle } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { BRAND } from "@/lib/constants";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="We'd love to hear from you. Reach out for inquiries, support, or collaborations."
      />

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            <ScrollReveal>
              <div className="space-y-8">
                <div>
                  <h2 className="font-heading text-2xl font-medium text-navy">
                    Get in Touch
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    Have a question about our products or need skincare advice?
                    Our team is here to help.
                  </p>
                </div>

                <div className="space-y-6">
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="flex items-start gap-4 rounded-xl p-4 transition-colors hover:bg-cream"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy/5">
                      <Mail className="h-5 w-5 text-gold" />
                    </div>
                    <div>
                      <p className="font-medium text-navy">Email</p>
                      <p className="text-sm text-muted-foreground">
                        {BRAND.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`tel:${BRAND.phone.replace(/\s/g, "")}`}
                    className="flex items-start gap-4 rounded-xl p-4 transition-colors hover:bg-cream"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy/5">
                      <Phone className="h-5 w-5 text-gold" />
                    </div>
                    <div>
                      <p className="font-medium text-navy">Phone</p>
                      <p className="text-sm text-muted-foreground">
                        {BRAND.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 rounded-xl p-4 transition-colors hover:bg-cream"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy/5">
                      <AtSign className="h-5 w-5 text-gold" />
                    </div>
                    <div>
                      <p className="font-medium text-navy">Instagram</p>
                      <p className="text-sm text-muted-foreground">
                        {BRAND.instagram}
                      </p>
                    </div>
                  </a>
                </div>

                <div className="overflow-hidden rounded-2xl">
                  <div className="relative flex h-64 items-center justify-center bg-navy/5">
                    <MapPin className="h-8 w-8 text-gold" />
                    <p className="absolute bottom-4 text-sm text-muted-foreground">
                      Google Maps — Location placeholder
                    </p>
                    <iframe
                      title="Nine Aura Location"
                      src="https://maps.google.com/maps?q=Mumbai%2C%20India&output=embed"
                      className="absolute inset-0 h-full w-full border-0 opacity-60"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="glass-card rounded-2xl p-8">
                <h2 className="font-heading mb-6 text-2xl font-medium text-navy">
                  Send a Message
                </h2>

                {submitted && (
                  <div className="mb-6 flex items-center gap-2 rounded-lg bg-green-50 p-4 text-green-700">
                    <CheckCircle className="h-5 w-5" />
                    Thank you! We&apos;ll get back to you soon.
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      {...register("name")}
                      className="mt-1.5"
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-destructive">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      {...register("email")}
                      className="mt-1.5"
                      placeholder="your@email.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-destructive">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      {...register("phone")}
                      className="mt-1.5"
                      placeholder="+91 XXXXX XXXXX"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-sm text-destructive">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      {...register("message")}
                      className="mt-1.5 min-h-[120px]"
                      placeholder="How can we help you?"
                    />
                    {errors.message && (
                      <p className="mt-1 text-sm text-destructive">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-navy text-white hover:bg-navy-light"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
