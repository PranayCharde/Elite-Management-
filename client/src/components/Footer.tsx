import { Link } from "wouter";
import { Briefcase, MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="bg-primary p-2 rounded-lg">
                <Briefcase className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold font-display leading-none text-white">Elite</span>
                <span className="text-xs font-medium tracking-wide text-primary uppercase leading-none mt-0.5">Management</span>
              </div>
            </Link>
            <p className="text-slate-400 leading-relaxed text-sm">
              We offer a blend of expertise and personalized support, tailoring our solutions to your unique needs and challenges to help you achieve your goals.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-display text-lg font-bold mb-6">Company</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Services', 'Clients', 'Contact'].map((item) => (
                <li key={item}>
                  <Link href={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`} className="text-sm hover:text-primary transition-colors flex items-center group">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700 mr-2 group-hover:bg-primary transition-colors"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-display text-lg font-bold mb-6">Services</h4>
            <ul className="space-y-4">
              {['Talent Assurance', 'Corporate Hiring', 'CV Revamping', 'Career Counseling', 'Profile Evaluation'].map((item) => (
                <li key={item}>
                  <Link href="/services" className="text-sm hover:text-primary transition-colors flex items-center group">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700 mr-2 group-hover:bg-primary transition-colors"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-display text-lg font-bold mb-6">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-slate-400">Shop no-641/1/17, Shivaji Nagar, Near S.D.School, Gurugram, Haryana, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm text-slate-400">+91 123 456 7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm text-slate-400">info@elitemanagement.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Elite Management Services. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
