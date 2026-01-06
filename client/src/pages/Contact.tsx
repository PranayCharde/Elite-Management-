import { 
  MapPin, 
  Phone, 
  Mail,
  Clock
} from 'lucide-react';
import AnimatedPageWrapper from '../components/AnimatedPageWrapper';
import { AnimatedOnScroll } from '../hooks/useScrollAnimations.jsx';
import { ContactForm } from '@/components/ContactForm';

export default function Contact() {
  return (
    <AnimatedPageWrapper>
      <AnimatedOnScroll className="relative content-center pt-40 pb-20 overflow-hidden bg-slate-50" direction="up">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-10 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6 leading-tight">
            Get In <span className="text-primary">Touch</span>
          </h1>
          <p className="mt-6 text-xl text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
            Have questions or want to learn more? Reach out to us and our team will get back to you soon.
          </p>
        </div>
      </AnimatedOnScroll>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <h2 className="text-3xl font-black text-slate-900">Contact Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: MapPin, title: 'Our Location', content: 'Gurugram, Haryana, India' },
                  { icon: Phone, title: 'Phone Number', content: '+91 (555) 123-4567' },
                  { icon: Mail, title: 'Email Address', content: 'info@elitemanagement.in' },
                  { icon: Clock, title: 'Working Hours', content: 'Mon - Fri: 9AM - 6PM' }
                ].map((item, i) => (
                  <div key={i} className="bg-slate-50 p-6 rounded-3xl border border-slate-100 hover-elevate transition-all">
                    <item.icon className="w-8 h-8 text-primary mb-4" />
                    <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600 text-sm whitespace-pre-line">{item.content}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm">
              <h2 className="text-3xl font-black text-slate-900 mb-8">Send us a <span className="text-primary">Message</span></h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </AnimatedPageWrapper>
  );
}
