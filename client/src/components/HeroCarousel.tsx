import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";

const slides = [
  {
    id: 1,
    title: "HR Excellence",
    subtitle: "Transforming Potential",
    description: "Elevate your workforce with innovative HR solutions that unlock the full potential of your employees.",
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80", // Corporate office team meeting
  },
  {
    id: 2,
    title: "Talent Hub",
    subtitle: "Attracting Top Talent",
    description: "Cultivating a workforce that drives results, ensuring a workplace that attracts, retains, and inspires talent.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80", // Diverse team collaboration
  },
  {
    id: 3,
    title: "Strategic Growth",
    subtitle: "Scaling Your Business",
    description: "Comprehensive management strategies designed to scale your operations efficiently and sustainably.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80", // Modern office architecture/planning
  },
];

export function HeroCarousel() {
  const [emblaRef] = useEmblaCarousel({ loop: true, duration: 20 }, [Autoplay({ delay: 6000 })]);

  return (
    <div className="relative h-screen min-h-[600px] overflow-hidden bg-slate-900" ref={emblaRef}>
      <div className="flex h-full touch-pan-y">
        {slides.map((slide) => (
          <div key={slide.id} className="relative flex-[0_0_100%] min-w-0 h-full">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex items-center">
              <div className="container-custom w-full">
                <div className="max-w-2xl text-white">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex items-center gap-2 mb-6"
                  >
                    <div className="bg-primary/20 backdrop-blur-sm p-1.5 rounded-lg">
                      <Star className="w-5 h-5 text-primary fill-primary" />
                    </div>
                    <span className="font-semibold tracking-wider text-primary uppercase text-sm">
                      {slide.subtitle}
                    </span>
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6"
                  >
                    {slide.title}
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-lg"
                  >
                    {slide.description}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-4"
                  >
                    <Link href="/contact">
                      <Button size="lg" className="rounded-full text-base px-8 h-14 bg-primary hover:bg-blue-600 shadow-lg shadow-blue-900/20">
                        Hire Talent Now <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </Link>
                    <Link href="/services">
                      <Button size="lg" variant="outline" className="rounded-full text-base px-8 h-14 border-white/20 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm">
                        Explore Services
                      </Button>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
