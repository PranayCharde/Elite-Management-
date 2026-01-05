import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  delay?: number;
}

export function ServiceCard({ title, description, image, icon, delay = 0 }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-colors z-10" />
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute -bottom-6 right-6 bg-white p-3 rounded-xl shadow-md border border-slate-100 z-20 group-hover:-translate-y-2 transition-transform duration-300">
          <div className="text-primary bg-primary/5 p-2 rounded-lg">
            {icon}
          </div>
        </div>
      </div>
      
      <div className="p-8 pt-10 flex flex-col flex-grow">
        <h3 className="text-xl font-bold font-display text-slate-900 mb-3 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-slate-600 mb-6 flex-grow leading-relaxed">
          {description}
        </p>
        
        <Link href="/contact" className="inline-flex items-center text-sm font-semibold text-primary hover:text-blue-700 transition-colors group/link">
          Learn More 
          <ArrowRight className="ml-1 w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
