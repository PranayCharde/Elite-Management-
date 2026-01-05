import { HeroCarousel } from "@/components/HeroCarousel";
import { ServiceCard } from "@/components/ServiceCard";
import { ContactForm } from "@/components/ContactForm";
import { 
  Users, 
  Clock, 
  Globe2, 
  Handshake, 
  FileCheck, 
  FileText, 
  Linkedin, 
  GraduationCap, 
  Briefcase, 
  UserSearch, 
  Video 
} from "lucide-react";
import { motion } from "framer-motion";

// Stock images for visual polish
const aboutImage = "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"; // Meeting room
const founderImage = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"; // Professional woman

export default function Home() {
  const benefits = [
    {
      title: "Screening & Filtering",
      description: "Professional competence and access to various industry segments ensures crisp cleaning of profiles.",
      icon: <FileCheck className="w-8 h-8 text-primary" />,
    },
    {
      title: "Timely Delivery",
      description: "Prompt responses, delivering quality with efficiency every single time for your urgent needs.",
      icon: <Clock className="w-8 h-8 text-primary" />,
    },
    {
      title: "Broad Network",
      description: "Managing versatile mandates across Pan India including both technical & non-technical bases.",
      icon: <Globe2 className="w-8 h-8 text-primary" />,
    },
    {
      title: "Expert Coordination",
      description: "A qualified and experienced team of recruiters working with leading job portals for best results.",
      icon: <Handshake className="w-8 h-8 text-primary" />,
    },
  ];

  const services = [
    {
      title: "Talent Assurance",
      description: "Streamlined Offer Process, Reference Checks Ensured for Confidence in Every Hire.",
      icon: <Users className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "CV Revamping",
      description: "Optimize Your LinkedIn & Elevate Your Digital Presence for Professional Excellence.",
      icon: <FileText className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "LinkedIn Review",
      description: "Expert Guidance for Informed Decisions and Fulfilling Professional Paths.",
      icon: <Linkedin className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Career Counseling",
      description: "Expert Guidance for Informed Decisions and Fulfilling Professional Paths.",
      icon: <GraduationCap className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Corporate Hiring",
      description: "Premier Corporate Hiring Solutions for Exceptional corporate Teams and Sustainable Success.",
      icon: <Briefcase className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Profile Evaluation",
      description: "Transforming Resumes for Impressive Career Advancement and Professional Success.",
      icon: <UserSearch className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Interview Setup",
      description: "In-House Interviews Simplified, Effortless Setup for Streamlined Recruitment Processes.",
      icon: <Video className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero Section */}
      <HeroCarousel />

      {/* 2. About Section */}
      <section className="section-padding bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50/50 skew-x-12 translate-x-1/2" />
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
                <h2 className="text-primary font-bold uppercase tracking-wider text-sm mb-3">About Our Agency</h2>
                <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6 leading-tight">
                  Strategic Solutions, <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                    Personalized Support
                  </span>
                </h3>
                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                  We offer a blend of expertise and personalized support, tailoring our solutions to your unique needs and challenges. We're here to help you attract and retain top talent, build a culture of engagement, and achieve your people-powered goals.
                </p>
                
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex items-center gap-6 max-w-md shadow-sm">
                  <img src={founderImage} alt="Shikha Gupta" className="w-16 h-16 rounded-full object-cover ring-2 ring-primary/20" />
                  <div>
                    <p className="font-display font-bold text-slate-900 text-lg">Shikha Gupta</p>
                    <p className="text-primary text-sm font-medium">Founder & CEO</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-slate-200">
                <img src={aboutImage} alt="Team meeting" className="w-full h-auto object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
              </div>
              {/* Decorative dots */}
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-[radial-gradient(circle,theme(colors.blue.500)_1px,transparent_1px)] bg-[length:12px_12px] opacity-30" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Benefits Section */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-primary font-bold uppercase tracking-wider text-sm mb-3">Why Choose Us</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
              Reason for Choosing Elite
            </h3>
            <p className="text-slate-600">
              We bring efficiency and excellence to every recruitment process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300 group"
              >
                <div className="bg-primary/5 p-4 rounded-xl w-16 h-16 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {benefit.icon}
                </div>
                <h4 className="text-xl font-bold font-display text-slate-900 mb-3">{benefit.title}</h4>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-primary font-bold uppercase tracking-wider text-sm mb-3">Solutions We Provide</h2>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
                Inspiring Staffing Solutions
              </h3>
              <p className="text-slate-600 text-lg">
                Experience seamless staffing experiences designed drive and support innovation within the team or organization.
              </p>
            </div>
            {/* Optional: Add View All button here if needed */}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="h-full">
                <ServiceCard 
                  title={service.title} 
                  description={service.description} 
                  image={service.image} 
                  icon={service.icon}
                  delay={index * 0.1}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Clients Section */}
      <section className="section-padding bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#3B82F6_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="container-custom relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-primary font-bold uppercase tracking-wider text-sm mb-3">Our Clientele</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-white">
              Esteemed Associates of EMS
            </h3>
          </div>

          {/* Logo Grid Placeholder */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer group h-24">
                <span className="text-white/40 font-bold text-xl group-hover:text-white/80 transition-colors">Client {i}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact Section */}
      <section className="section-padding bg-slate-50 relative">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 bg-white rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50">
            {/* Left Info Panel */}
            <div className="lg:col-span-2 bg-slate-900 text-white p-12 flex flex-col justify-between">
              <div>
                <h3 className="text-3xl font-display font-bold mb-6">Let's Discuss Your Needs</h3>
                <p className="text-slate-400 mb-8 leading-relaxed">
                  Ready to transform your workforce? Reach out to us for a personalized consultation.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/20 p-3 rounded-lg">
                      <Globe2 className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Headquarters</h4>
                      <p className="text-slate-400 text-sm">Gurugram, Haryana, India</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/20 p-3 rounded-lg">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Working Hours</h4>
                      <p className="text-slate-400 text-sm">Mon - Fri: 9am - 6pm</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-12">
                <p className="text-sm text-slate-500">Elite Management Services India</p>
              </div>
            </div>

            {/* Right Form Panel */}
            <div className="lg:col-span-3 p-12">
              <h3 className="text-2xl font-display font-bold text-slate-900 mb-2">Send us a message</h3>
              <p className="text-slate-500 mb-8">Fill out the form below and our team will get back to you.</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
