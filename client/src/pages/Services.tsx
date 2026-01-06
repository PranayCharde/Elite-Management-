import { 
  Briefcase, 
  TrendingUp, 
  Users,
  CheckCircle
} from 'lucide-react';
import AnimatedPageWrapper from '../components/AnimatedPageWrapper';

const services = [
  {
    icon: Briefcase,
    title: 'Career Assessment',
    description: 'Evaluation of your skills and personality to identify ideal career paths.',
    features: ['Personality assessment', 'Skills evaluation', 'Interest mapping']
  },
  {
    icon: TrendingUp,
    title: 'Skill Development',
    description: 'Personalized roadmap to acquire the skills needed for your target career.',
    features: ['Gap analysis', 'Learning pathway', 'Resource recommendations']
  },
  {
    icon: Users,
    title: 'Mentorship',
    description: 'Connect with industry professionals for guidance and networking.',
    features: ['One-on-one sessions', 'Industry insights', 'Networking events']
  }
];

export default function Services() {
  return (
    <AnimatedPageWrapper>
      <section className="relative pt-40 pb-20 overflow-hidden bg-slate-900 text-white">
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-6">Our <span className="text-primary">Services</span></h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto font-medium">
            Professional solutions designed to accelerate your growth and success.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <div key={i} className="p-8 rounded-3xl border border-slate-100 bg-slate-50 hover-elevate transition-all">
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <s.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
                <p className="text-slate-600 mb-6">{s.description}</p>
                <ul className="space-y-3">
                  {s.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm font-medium text-slate-700">
                      <CheckCircle className="w-5 h-5 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </AnimatedPageWrapper>
  );
}
