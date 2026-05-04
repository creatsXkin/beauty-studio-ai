import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "../components/ui/Button";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=2000" 
            alt="Premium Salon Interior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/40 mix-blend-multiply" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 text-center mt-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl mx-auto space-y-6"
          >
            <motion.h1 
              variants={fadeInUp}
              className="font-serif text-5xl md:text-7xl lg:text-8xl text-white tracking-tight leading-tight"
            >
              Elevate Your Beauty
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-white/90 max-w-xl mx-auto font-light"
            >
              Experience the ultimate transformation at Glamour Heights. Where modern trends meet timeless elegance.
            </motion.p>
            <motion.div variants={fadeInUp} className="pt-8">
              <Link to="/book">
                <Button size="lg" className="text-lg shadow-xl">
                  Book Your Glow-Up Today
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="space-y-6"
            >
              <h4 className="text-rose-gold tracking-widest uppercase text-sm font-semibold">Welcome to Glamour Heights</h4>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight text-charcoal">
                Your Sanctuary for <br/> Premium Beauty Care.
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg pt-4">
                Located in the heart of Ahmedabad, Glamour Heights is a luxury salon dedicated to helping you discover your best self. From bespoke haircuts and color to rejuvenating spa treatments and flawless bridal makeup, our expert team ensures an unparalleled experience of pampering and perfection.
              </p>
              <div className="pt-4">
                <Link to="/about" className="inline-flex items-center text-charcoal font-medium hover:text-rose-gold transition-colors pb-1 border-b border-charcoal hover:border-rose-gold">
                  Discover Our Story <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[600px] rounded-t-full overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=1000" 
                alt="Woman passing hand over face"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-warm-beige">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16"
          >
            <h4 className="text-rose-gold tracking-widest uppercase text-sm font-semibold mb-3">Our Expertise</h4>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal">Featured Services</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Hair Styling", image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80", desc: "Precision cuts, bespoke coloring, and luxury treatments." },
              { title: "Bridal Makeup", image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80", desc: "Flawless artistry for your most special day." },
              { title: "Spa & Wellness", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80", desc: "Rejuvenating therapies to restore mind and body." }
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group relative overflow-hidden bg-white shadow-sm hover:shadow-xl transition-shadow"
              >
                <div className="h-72 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-8 pb-10">
                  <h3 className="font-serif text-2xl mb-3">{service.title}</h3>
                  <p className="text-gray-500 mb-6">{service.desc}</p>
                  <Link to="/services" className="text-rose-gold font-medium uppercase text-xs tracking-wider border-b border-transparent hover:border-rose-gold transition-colors pb-1">
                    View Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16">
            <Link to="/services">
              <Button variant="outline" size="lg">Explore All Services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial Sneak Peek */}
      <section className="py-24 bg-rose-gold text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center space-x-1 mb-8">
              {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={24} className="text-white" />)}
            </div>
            <p className="font-serif text-2xl md:text-4xl leading-relaxed mb-8">
              "An absolutely incredible experience. The staff is highly professional, and they transformed my hair exactly how I envisioned. Truly the best salon in Ahmedabad."
            </p>
            <span className="uppercase tracking-widest text-sm font-semibold">- Neha Sharma</span>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
