import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "../components/ui/Button";

const SERVICES_LIST = [
  "Signature Haircut",
  "Balayage / Ombre",
  "Keratin Treatment",
  "Deep Conditioning Spa",
  "Diamond Facial",
  "Deep Pore Cleanup",
  "Anti-Aging Treatment",
  "Bridal Makeup Package",
  "Party / Event Makeup",
  "Aromatherapy Massage",
  "Body Polishing"
];

export function Book() {
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 800);
  };

  return (
    <div className="w-full bg-soft-pink min-h-screen pb-24">
      {/* Header */}
      <section className="bg-charcoal text-white py-20 text-center">
        <div className="container mx-auto px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl text-rose-gold mb-4"
          >
            Book Appointment
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-2xl mx-auto text-lg"
          >
            Reserve your time for pampering. Fill out the form below and we'll confirm your session.
          </motion.p>
        </div>
      </section>

      <div className="container mx-auto px-4 mt-16 max-w-2xl">
        {isSuccess ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-12 text-center rounded-sm shadow-sm"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h2 className="font-serif text-3xl text-charcoal mb-4">You're All Set!</h2>
            <p className="text-gray-600 mb-8">Thank you for booking with Glamour Heights. We have received your request and will contact you shortly to confirm your appointment details.</p>
            <Button onClick={() => setIsSuccess(false)} variant="outline">Book Another Session</Button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 md:p-12 shadow-sm rounded-sm"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Personal Info */}
              <div className="space-y-6">
                <h3 className="font-serif text-2xl text-charcoal border-b pb-2">Personal Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input type="text" id="firstName" required className="w-full border border-gray-300 p-3 focus:outline-none focus:border-rose-gold focus:ring-1 focus:ring-rose-gold transition-colors bg-gray-50/50" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input type="text" id="lastName" required className="w-full border border-gray-300 p-3 focus:outline-none focus:border-rose-gold focus:ring-1 focus:ring-rose-gold transition-colors bg-gray-50/50" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" id="email" required className="w-full border border-gray-300 p-3 focus:outline-none focus:border-rose-gold focus:ring-1 focus:ring-rose-gold transition-colors bg-gray-50/50" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input type="tel" id="phone" required className="w-full border border-gray-300 p-3 focus:outline-none focus:border-rose-gold focus:ring-1 focus:ring-rose-gold transition-colors bg-gray-50/50" />
                  </div>
                </div>
              </div>

              {/* Service & Time */}
              <div className="space-y-6 pt-6">
                <h3 className="font-serif text-2xl text-charcoal border-b pb-2">Appointment Details</h3>
                
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">Select Service</label>
                  <select id="service" required className="w-full border border-gray-300 p-3 focus:outline-none focus:border-rose-gold focus:ring-1 focus:ring-rose-gold transition-colors bg-gray-50/50 text-gray-700">
                    <option value="">Choose a service...</option>
                    {SERVICES_LIST.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
                    <input type="date" id="date" required className="w-full border border-gray-300 p-3 focus:outline-none focus:border-rose-gold focus:ring-1 focus:ring-rose-gold transition-colors bg-gray-50/50 text-gray-700" />
                  </div>
                  <div>
                    <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-1">Preferred Time</label>
                    <select id="time" required className="w-full border border-gray-300 p-3 focus:outline-none focus:border-rose-gold focus:ring-1 focus:ring-rose-gold transition-colors bg-gray-50/50 text-gray-700">
                      <option value="">Choose a time...</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:30 AM">11:30 AM</option>
                      <option value="1:00 PM">1:00 PM</option>
                      <option value="3:00 PM">3:00 PM</option>
                      <option value="4:30 PM">4:30 PM</option>
                      <option value="6:00 PM">6:00 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">Special Requests / Notes</label>
                  <textarea id="notes" rows={3} className="w-full border border-gray-300 p-3 focus:outline-none focus:border-rose-gold focus:ring-1 focus:ring-rose-gold transition-colors bg-gray-50/50 text-gray-700 resize-none"></textarea>
                </div>
              </div>

              <div className="pt-6">
                <Button type="submit" size="lg" className="w-full text-lg h-14">Confirm Booking Request</Button>
                <p className="text-xs text-center text-gray-500 mt-4 px-4">
                  By booking, you agree to our cancellation policy. Appointments cancelled within 24 hours may incur a fee.
                </p>
              </div>

            </form>
          </motion.div>
        )}
      </div>
    </div>
  );
}
