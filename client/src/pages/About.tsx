/* eslint-disable no-unused-vars */
import {
  Users,
  Target,
  Globe,
  Heart,
  Lightbulb
} from 'lucide-react';
import AnimatedPageWrapper from '../components/AnimatedPageWrapper';
import { AnimatedOnScroll, StaggerContainer, StaggerItem, ParallaxElement } from '../hooks/useScrollAnimations.jsx';

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'We strive for the highest standards in education and service delivery.'
  },
  {
    icon: Heart,
    title: 'Student-Centered',
    description: 'Everything we do is focused on empowering student success and growth.'
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We embrace cutting-edge technology to enhance learning experiences.'
  }
];

export default function About() {
  return (
    <AnimatedPageWrapper>
      <ParallaxElement className="relative content-center overflow-hidden bg-gradient-to-b from-white to-slate-50 section-padding">
        <div className="absolute inset-0 z-0">
          <ParallaxElement speed={0.3} className="absolute top-10 right-10 w-72 h-72 bg-accent rounded-full opacity-20 blur-3xl">{null}</ParallaxElement>
          <ParallaxElement speed={0.5} className="absolute bottom-10 left-10 w-64 h-64 bg-accent rounded-full opacity-20 blur-3xl">{null}</ParallaxElement>
        </div>

        <div className="container-custom relative z-10">
          <AnimatedOnScroll className="text-center" direction="up">
            <span className="inline-flex items-center px-4 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide">
              About Elite Management
            </span>
          </AnimatedOnScroll>

          <AnimatedOnScroll className="text-center mt-4 mb-10" direction="up" delay={0.1}>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight text-primary">
              Empowering careers with
              <span className="block text-accent mt-2">industry‑ready education</span>
            </h1>
          </AnimatedOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedOnScroll direction="right" delay={0.4}>
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-primary/10 bg-white aspect-video flex items-center justify-center">
                <Users className="w-20 h-20 text-primary/20" />
              </div>
            </AnimatedOnScroll>

            <AnimatedOnScroll className="space-y-6" direction="left" delay={0.2}>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-tight text-slate-900">
                Elite Management
              </h2>
              <p className="text-base md:text-lg text-slate-600 font-medium leading-relaxed">
                We're on a mission to democratize education and empower learners worldwide
                with accessible, high‑quality courses.
              </p>
              <ul className="mt-4 space-y-4">
                {[
                  { t: 'Industry-aligned curriculum', d: 'Programs designed with inputs from professionals.' },
                  { t: 'Hands-on learning', d: 'Real projects that help learners build portfolios.' },
                  { t: 'Career support', d: 'Guidance and placement assistance for graduates.' }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-bold text-slate-900">{item.t}</p>
                      <p className="text-sm text-slate-500">{item.d}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </AnimatedOnScroll>
          </div>
        </div>
      </ParallaxElement>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatedOnScroll direction="up" className="bg-slate-50 p-8 md:p-10 rounded-3xl border border-slate-100 hover-elevate transition-all">
              <Target className="w-12 h-12 text-primary mb-6" />
              <h2 className="text-3xl font-black mb-4 text-slate-900">Our Mission</h2>
              <p className="text-slate-600 leading-relaxed font-medium">
                To provide accessible, high‑quality education to learners everywhere, breaking down barriers
                to knowledge and empowering individuals.
              </p>
            </AnimatedOnScroll>
            <AnimatedOnScroll direction="up" delay={0.2} className="bg-slate-50 p-8 md:p-10 rounded-3xl border border-slate-100 hover-elevate transition-all">
              <Globe className="w-12 h-12 text-primary mb-6" />
              <h2 className="text-3xl font-black mb-4 text-slate-900">Our Vision</h2>
              <p className="text-slate-600 leading-relaxed font-medium">
                To become the world's leading online learning platform, where anyone can access the education they need.
              </p>
            </AnimatedOnScroll>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
              Our Core <span className="text-primary">Values</span>
            </h2>
            <p className="text-lg text-slate-600 font-medium">The principles that guide everything we do.</p>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <StaggerItem key={i}>
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center hover-elevate transition-all">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <v.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{v.title}</h3>
                  <p className="text-slate-600 text-sm">{v.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </AnimatedPageWrapper>
  );
}
