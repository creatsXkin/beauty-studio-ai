import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";

const SERVICES_DATA = [
  {
    category: "Hair",
    items: [
      { name: "Signature Haircut", desc: "Consultation, wash, bespoke cut, and blow-dry styling.", duration: "60 Min", price: "₹1,200" },
      { name: "Balayage / Ombre", desc: "Hand-painted dimensional color tailored to your features.", duration: "180 Min", price: "From ₹5,500" },
      { name: "Keratin Treatment", desc: "Frizz-reduction and smoothing treatment for silky hair.", duration: "120 Min", price: "From ₹4,000" },
      { name: "Deep Conditioning Spa", desc: "Intense hydration and scalp massage to restore vitality.", duration: "60 Min", price: "₹1,500" },
    ]
  },
  {
    category: "Skin",
    items: [
      { name: "Diamond Facial", desc: "Skin polishing and brightening for a flawless, glowing complexion.", duration: "90 Min", price: "₹2,500" },
      { name: "Deep Pore Cleanup", desc: "Extraction and purification for acne-prone or congested skin.", duration: "60 Min", price: "₹1,200" },
      { name: "Anti-Aging Treatment", desc: "Firming massage and collagen-boosting masks.", duration: "90 Min", price: "₹3,000" },
    ]
  },
  {
    category: "Makeup",
    items: [
      { name: "Bridal Makeup Package", desc: "HD/Airbrush makeup, hair styling, draping, and trial session.", duration: "240 Min", price: "From ₹15,000" },
      { name: "Party / Event Makeup", desc: "Flawless long-lasting makeup for special occasions.", duration: "90 Min", price: "₹3,500" },
      { name: "Engagement Look", desc: "Soft, romantic glamour perfect for engagement ceremonies.", duration: "120 Min", price: "₹8,000" },
    ]
  },
  {
    category: "Spa & Wellness",
    items: [
      { name: "Aromatherapy Massage", desc: "Full body relaxation massage using essential oils.", duration: "60 Min", price: "₹2,000" },
      { name: "Body Polishing", desc: "Exfoliation and hydration for smooth, radiant skin all over.", duration: "90 Min", price: "₹3,200" },
      { name: "Classic Manicure & Pedicure", desc: "Nail shaping, cuticle care, massage, and polish.", duration: "75 Min", price: "₹1,000" },
    ]
  }
];

export function Services() {
  const [activeTab, setActiveTab] = useState("Hair");

  return (
    <div className="w-full bg-warm-beige min-h-screen pb-24">
      {/* Header */}
      <section className="bg-charcoal text-white py-20 text-center">
        <div className="container mx-auto px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl mb-4 text-rose-gold"
          >
            Our Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-2xl mx-auto text-lg"
          >
            Curated treatments designed to relax, rejuvenate, and reinvent.
          </motion.p>
        </div>
      </section>

      {/* Menu / Tabs */}
      <div className="container mx-auto px-4 mt-16">
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {SERVICES_DATA.map((cat) => (
            <button
              key={cat.category}
              onClick={() => setActiveTab(cat.category)}
              className={`px-8 py-3 text-sm tracking-widest uppercase transition-colors border-b-2 ${
                activeTab === cat.category 
                ? "border-rose-gold text-charcoal font-semibold" 
                : "border-transparent text-gray-500 hover:text-charcoal"
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {/* Selected Category Content */}
        <div className="max-w-4xl mx-auto">
          {SERVICES_DATA.map((cat) => (
            <div key={cat.category} className={activeTab === cat.category ? "block" : "hidden"}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: activeTab === cat.category ? 1 : 0, y: activeTab === cat.category ? 0 : 20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {cat.items.map((item, index) => (
                  <div key={index} className="bg-white p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between border-l-4 border-rose-gold shadow-sm hover:shadow-md transition-shadow">
                    <div className="md:w-2/3 mb-4 md:mb-0">
                      <h3 className="font-serif text-2xl text-charcoal mb-2">{item.name}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                    <div className="md:w-1/3 text-left md:text-right flex flex-col justify-between">
                      <span className="text-xl font-medium text-charcoal">{item.price}</span>
                      <span className="text-sm text-gray-400 mt-1 uppercase tracking-wider">{item.duration}</span>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link to="/book">
            <Button size="lg">Book Your Selection</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
