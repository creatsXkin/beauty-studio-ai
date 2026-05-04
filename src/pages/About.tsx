import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export function About() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-soft-pink py-20 text-center">
        <div className="container mx-auto px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl text-charcoal mb-4"
          >
            About Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 max-w-2xl mx-auto text-lg"
          >
            Discover the story, the passion, and the experts behind Glamour Heights.
          </motion.p>
        </div>
      </section>

      {/* Story & Mission */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="space-y-6"
            >
              <h2 className="font-serif text-4xl text-charcoal">Our Story & Mission</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Founded with a passion for celebrating individual beauty, Glamour Heights Beauty Salon has grown into one of Ahmedabad's most trusted luxury beauty destinations. We believe that true beauty shines from within, and our mission is to enhance that natural glow through tailored, premium services.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg">
                In our serene sanctuary at CG Road, we blend state-of-the-art techniques with top-tier products to deliver exceptional results. Your satisfaction and well-being are at the core of everything we do.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1521590832167-7bfc17484d20?auto=format&fit=crop&w=1000&q=80" 
                alt="Salon Interior" 
                className="w-full h-[500px] object-cover rounded-sm shadow-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-warm-beige">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-4xl text-charcoal mb-6">Why Choose Glamour Heights?</h2>
            <p className="text-gray-600 text-lg">We don't just provide a service; we provide an experience. Here's what sets us apart.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Expert Professionals", desc: "Our team consists of highly trained stylists, makeup artists, and skincare experts with years of industry experience." },
              { title: "Premium Products", desc: "We exclusively use top-tier, globally recognized brands to ensure the health and vitality of your hair and skin." },
              { title: "Immaculate Hygiene", desc: "Your safety is paramount. We maintain rigorous sanitization protocols across all our tools and spaces." }
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-white p-10 rounded-sm shadow-sm text-center"
              >
                <div className="w-16 h-16 mx-auto bg-soft-pink rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 size={32} className="text-rose-gold" />
                </div>
                <h3 className="font-serif text-xl mb-4">{feature.title}</h3>
                <p className="text-gray-500">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl text-charcoal mb-16">Meet Our Experts</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { name: "Priya Singh", role: "Creative Director & Lead Stylist", img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=600&q=80" },
              { name: "Ananya Patel", role: "Senior Bridal Makeup Artist", img: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=600&q=80" },
              { name: "Dr. Riya Shah", role: "Resident Skincare Expert", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80" },
              { name: "Meera Desai", role: "Spa & Wellness Therapist", img: "https://images.unsplash.com/photo-1588612450532-6bbd7c588506?auto=format&fit=crop&w=600&q=80" }
            ].map((member, i) => (
              <motion.div 
                key={member.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="h-80 overflow-hidden mb-6">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <h3 className="font-serif text-xl font-medium">{member.name}</h3>
                <p className="text-rose-gold tracking-wide text-xs uppercase mt-2">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
