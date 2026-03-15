import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';

export default function Contact() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "mainEntity": {
      "@type": "Organization",
      "name": "HSE Academy Nowshera",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+923121919645",
        "contactType": "customer service",
        "areaServed": "PK",
        "availableLanguage": ["English", "Urdu"]
      }
    }
  };

  return (
    <>
      <SEO
        title="Contact HSE Academy Nowshera | Get Admission"
        description="Contact HSE Academy Nowshera for admission inquiries, course details, and career counseling. Call us at +92 312 1919645 or visit our institute."
        keywords="Contact HSE Academy, Admission HSE Institute Nowshera, Safety Courses Contact"
        schema={schema}
      />

      {/* Page Header */}
      <div className="bg-blue-900 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg text-blue-200 max-w-2xl mx-auto">
            Have questions about our courses or admissions? We're here to help. Reach out to our team today.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
            
            {/* Contact Information */}
            <div className="lg:w-1/3 space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
              >
                <h2 className="text-2xl font-bold text-slate-900 mb-8">Get in Touch</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-blue-50 p-3 rounded-xl text-blue-600 mr-4 shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 mb-1">Our Location</h3>
                      <p className="text-slate-600 leading-relaxed">
                        2nd Floor, Opposite Flying Coach Adda,<br />
                        Allah Ho Akbar Plaza,<br />
                        Nowshera, KPK, Pakistan, 24110
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-emerald-50 p-3 rounded-xl text-emerald-600 mr-4 shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 mb-1">Phone Number</h3>
                      <p className="text-slate-600">
                        <a href="tel:+923121919645" className="hover:text-emerald-600 transition-colors">
                          +92 312 1919645
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-amber-50 p-3 rounded-xl text-amber-600 mr-4 shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 mb-1">Email Address</h3>
                      <p className="text-slate-600">
                        <a href="mailto:info@hseacademy.com" className="hover:text-amber-600 transition-colors">
                          info@hseacademy.com
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-purple-50 p-3 rounded-xl text-purple-600 mr-4 shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 mb-1">Working Hours</h3>
                      <p className="text-slate-600">
                        Monday - Saturday<br />
                        09:00 AM - 06:00 PM
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-10">
                  <a
                    href="https://wa.me/923121919645"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-4 rounded-xl font-bold text-center flex items-center justify-center transition-colors shadow-lg shadow-[#25D366]/30"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Chat on WhatsApp
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:w-2/3">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100"
              >
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Send Us a Message</h2>
                <p className="text-slate-600 mb-8">Fill out the form below and our admission team will get back to you shortly.</p>
                
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                        placeholder="+92 300 1234567"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                      placeholder="john@example.com"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="course" className="block text-sm font-medium text-slate-700 mb-2">Interested Course</label>
                    <select
                      id="course"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all bg-white"
                    >
                      <option value="">Select a course...</option>
                      <option value="nebosh">NEBOSH IGC</option>
                      <option value="iosh">IOSH Managing Safely</option>
                      <option value="osha">OSHA 30 Hours</option>
                      <option value="nvq">NVQ Level 3/6</option>
                      <option value="othm">OTHM Diplomas</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Your Message</label>
                    <textarea
                      id="message"
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all resize-none"
                      placeholder="How can we help you?"
                      required
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors flex items-center justify-center shadow-lg shadow-blue-600/30"
                  >
                    Send Message
                    <Send className="w-5 h-5 ml-2" />
                  </button>
                </form>
              </motion.div>
            </div>
          </div>

          {/* Google Map */}
          <div className="mt-16 rounded-3xl overflow-hidden shadow-xl border border-slate-100 h-[400px] relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.864389178224!2d71.9760773!3d34.0088924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d93b0000000001%3A0x0!2zMzTCsDAwJzMyLjAiTiA3McKwNTgnMzMuOSJF!5e0!3m2!1sen!2s!4v1650000000000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="HSE Academy Nowshera Location"
              className="absolute inset-0"
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
}
