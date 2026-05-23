'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="py-12 sm:py-20 max-w-7xl mx-auto">
      <div className="text-center mb-16 sm:mb-24">
        <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Get in <span className="text-blue-600">Touch</span></h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
          Have questions about our courses or technical issues? Our team is here to help you 24/7.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Contact Info & Support Channels */}
        <div className="space-y-12">
          <div>
            <h2 className="text-2xl font-bold mb-8">Support Channels</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-6 bg-white dark:bg-zinc-900 rounded-3xl border dark:border-zinc-800 shadow-sm">
                <div className="text-3xl mb-4">📧</div>
                <h3 className="font-bold mb-1">Email Us</h3>
                <p className="text-xs text-gray-500 mb-4">Response within 2 hours</p>
                <a href="mailto:support@rojgarjugaad.com" className="text-blue-600 font-bold text-sm hover:underline">support@rojgarjugaad.com</a>
              </div>
              <div className="p-6 bg-white dark:bg-zinc-900 rounded-3xl border dark:border-zinc-800 shadow-sm">
                <div className="text-3xl mb-4">📞</div>
                <h3 className="font-bold mb-1">Call Support</h3>
                <p className="text-xs text-gray-500 mb-4">Mon-Sat, 9am - 7pm</p>
                <a href="tel:+919876543210" className="text-blue-600 font-bold text-sm hover:underline">+91 98765 43210</a>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6">Our Office</h2>
            <div className="p-8 bg-zinc-900 text-white rounded-[2.5rem] relative overflow-hidden shadow-xl">
              <div className="relative z-10">
                <p className="text-zinc-400 uppercase text-[10px] font-black tracking-widest mb-4">Headquarters</p>
                <p className="text-lg font-medium leading-relaxed mb-6">
                  123, Education Hub, <br />
                  Digital Plaza, Sector 62, <br />
                  Noida, Uttar Pradesh - 201301
                </p>
                <button className="text-sm font-bold text-blue-400 hover:text-blue-300">View on Google Maps &rarr;</button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 rounded-full blur-3xl" />
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] p-8 sm:p-12 border dark:border-zinc-800 shadow-2xl relative">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl mb-6">✅</div>
              <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
              <p className="text-gray-500 mb-8">Thank you for reaching out. Our team will get back to you shortly.</p>
              <Button onClick={() => setSubmitted(false)} variant="outline">Send another message</Button>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold mb-2">Send a Message</h2>
              <p className="text-sm text-gray-500 mb-10">Fill out the form below and we&apos;ll reach out to you.</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name" className="text-xs font-bold uppercase text-gray-400 px-1">Full Name</Label>
                    <Input id="contact-name" placeholder="John Doe" className="px-5 py-6 bg-gray-50 dark:bg-zinc-800 border-none rounded-2xl text-sm" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-email" className="text-xs font-bold uppercase text-gray-400 px-1">Email</Label>
                    <Input id="contact-email" type="email" placeholder="john@example.com" className="px-5 py-6 bg-gray-50 dark:bg-zinc-800 border-none rounded-2xl text-sm" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-subject" className="text-xs font-bold uppercase text-gray-400 px-1">Subject</Label>
                  <Input id="contact-subject" placeholder="How can we help?" className="px-5 py-6 bg-gray-50 dark:bg-zinc-800 border-none rounded-2xl text-sm" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-message" className="text-xs font-bold uppercase text-gray-400 px-1">Message</Label>
                  <textarea 
                    id="contact-message" 
                    rows={4} 
                    className="w-full px-5 py-4 bg-gray-50 dark:bg-zinc-900 border-none rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                    placeholder="Tell us more about your inquiry..."
                    required
                  ></textarea>
                </div>

                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-8 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl text-lg"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
