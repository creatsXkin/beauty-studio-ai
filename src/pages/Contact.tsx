import { motion } from "motion/react";
import { Button } from "../components/ui/Button";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { BUSINESS_INFO } from "../constants";

export function Contact() {
  return (
    <div className="w-full bg-warm-beige pb-24">
      {/* Header */}
      <section className="bg-charcoal text-white py-20 text-center">
        <div className="container mx-auto px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl text-rose-gold mb-4"
          >
            Contact Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-2xl mx-auto text-lg"
          >
            We'd love to hear from you. Reach out to schedule a consultation or ask a question.
          </motion.p>
        </div>
      </section>

      <div className="container mx-auto px-4 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-10 shadow-sm"
          >
            <h2 className="font-serif text-3xl text-charcoal mb-8">Send a Message</h2>
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Message sent successfully!"); }}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input type="text" id="name" required className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-rose-gold transition-colors bg-transparent" placeholder="Jane Doe" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input type="email" id="email" required className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-rose-gold transition-colors bg-transparent" placeholder="jane@example.com" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input type="tel" id="phone" required className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-rose-gold transition-colors bg-transparent" placeholder="+91 XXXX XXXXX" />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea id="message" rows={4} required className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-rose-gold transition-colors bg-transparent resize-none" placeholder="How can we help you?"></textarea>
              </div>
              <Button type="submit" size="lg" className="w-full mt-4">Send Message</Button>
            </form>
          </motion.div>

          {/* Contact Details & Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 shadow-sm border-t-4 border-rose-gold">
                <div className="flex items-center mb-4">
                  <MapPin className="text-rose-gold mr-3" size={24} />
                  <h3 className="font-serif text-xl">Visit Us</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{BUSINESS_INFO.address}</p>
              </div>

              <div className="bg-white p-8 shadow-sm border-t-4 border-rose-gold">
                <div className="flex items-center mb-4">
                  <Clock className="text-rose-gold mr-3" size={24} />
                  <h3 className="font-serif text-xl">Hours</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-2"><span className="font-medium text-charcoal">Mon-Sat:</span> {BUSINESS_INFO.workingHours.weekdays}</p>
                <p className="text-gray-600 text-sm leading-relaxed"><span className="font-medium text-charcoal">Sunday:</span> {BUSINESS_INFO.workingHours.sunday}</p>
              </div>

              <div className="bg-white p-8 shadow-sm border-t-4 border-rose-gold">
                <div className="flex items-center mb-4">
                  <Phone className="text-rose-gold mr-3" size={24} />
                  <h3 className="font-serif text-xl">Call Us</h3>
                </div>
                <p className="text-gray-600 text-sm">{BUSINESS_INFO.phone}</p>
              </div>

              <div className="bg-white p-8 shadow-sm border-t-4 border-rose-gold">
                <div className="flex items-center mb-4">
                  <Mail className="text-rose-gold mr-3" size={24} />
                  <h3 className="font-serif text-xl">Email Us</h3>
                </div>
                <p className="text-gray-600 text-sm">{BUSINESS_INFO.email}</p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="h-64 bg-gray-200 rounded-sm overflow-hidden flex items-center justify-center relative w-full">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14686.792556272583!2d72.548312019488!3d23.034856094622765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84f509ce18eb%3A0x6bba847587c60312!2sNavrangpura%2C%20Ahmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1703661234567!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Navrangpura"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
