import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, Award, Users, BookOpen, ArrowRight, CheckCircle2, PhoneCall } from 'lucide-react';
import { courses } from '../data/courses';
import SEO from '../components/SEO';

export default function Home() {
  const popularCourses = courses.slice(0, 6);

  const schema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "HSE Academy Nowshera",
    "description": "Professional training institute providing national and international certifications in Occupational Health and Safety.",
    "url": "https://hseacademynowshera.com",
    "logo": "https://hseacademynowshera.com/logo.png",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "2nd Floor, Opposite Flying Coach Adda, Allah Ho Akbar Plaza",
      "addressLocality": "Nowshera",
      "addressRegion": "KPK",
      "postalCode": "24110",
      "addressCountry": "PK"
    },
    "telephone": "+923121919645",
    "sameAs": [
      "https://www.facebook.com/hseacademynowshera",
      "https://www.linkedin.com/company/hseacademynowshera"
    ]
  };

  return (
    <>
      <SEO
        title="HSE Academy Nowshera | Best Safety Courses Institute"
        description="HSE Academy Nowshera offers top-rated NEBOSH, IOSH, OSHA, and Safety Diploma courses. Get international health and safety certifications to boost your career."
        keywords="HSE Institute Nowshera, Safety Courses Nowshera, NEBOSH Course Nowshera, IOSH Course Nowshera, OSHA Course Nowshera, Safety Diploma Nowshera, Health and Safety Institute Nowshera"
        schema={schema}
      />

      {/* Hero Section */}
      <section className="relative bg-blue-900 text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Safety Training"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-blue-900/80 mix-blend-multiply"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-blue-800 text-blue-200 text-sm font-semibold tracking-wider mb-6 border border-blue-700">
                PREMIER SAFETY INSTITUTE IN NOWSHERA
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Build Your Career in <span className="text-blue-400">Health & Safety</span>
              </h1>
              <p className="text-lg md:text-xl text-blue-100 mb-10 leading-relaxed max-w-2xl">
                Get internationally recognized certifications like NEBOSH, IOSH, and OSHA. Join HSE Academy Nowshera and become a certified safety professional.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/courses"
                  className="bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors text-center flex items-center justify-center shadow-lg shadow-blue-500/30"
                >
                  Explore Courses
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link
                  to="/contact"
                  className="bg-white hover:bg-gray-100 text-blue-900 px-8 py-4 rounded-lg font-bold text-lg transition-colors text-center border border-transparent hover:border-blue-200 shadow-lg"
                >
                  Get Admission
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-start p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className="bg-blue-100 p-4 rounded-xl text-blue-600 mr-5 shrink-0">
                <Award className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Global Certification</h3>
                <p className="text-slate-600 leading-relaxed">Internationally recognized qualifications that open doors to global career opportunities.</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-start p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className="bg-emerald-100 p-4 rounded-xl text-emerald-600 mr-5 shrink-0">
                <Users className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Expert Trainers</h3>
                <p className="text-slate-600 leading-relaxed">Learn from industry veterans with years of practical experience in health and safety.</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-start p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className="bg-amber-100 p-4 rounded-xl text-amber-600 mr-5 shrink-0">
                <BookOpen className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Practical Learning</h3>
                <p className="text-slate-600 leading-relaxed">Hands-on training methodologies designed to prepare you for real-world safety challenges.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  alt="HSE Training Session"
                  className="rounded-2xl shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-8 -right-8 bg-blue-600 text-white p-8 rounded-2xl shadow-xl hidden md:block">
                  <div className="text-4xl font-bold mb-2">10+</div>
                  <div className="text-blue-100 font-medium">Years of Excellence</div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4 block">About HSE Academy</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                Empowering Professionals with World-Class Safety Education
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Located in the heart of Nowshera, HSE Academy is dedicated to raising the standard of occupational health and safety through premium education and training. We believe that a safe workplace is a fundamental right, and our mission is to equip individuals with the knowledge to make that a reality.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  "Accredited by international safety organizations",
                  "State-of-the-art training facilities",
                  "Comprehensive career guidance and placement support",
                  "Flexible learning schedules for working professionals"
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 mr-3 shrink-0" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/about"
                className="inline-flex items-center text-blue-600 font-bold hover:text-blue-800 transition-colors group"
              >
                Learn More About Us
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4 block">Our Programs</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Popular Safety Courses</h2>
            <p className="text-lg text-slate-600">
              Choose from our range of globally recognized certifications designed to accelerate your career in health and safety management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all group flex flex-col h-full"
              >
                <div className="p-8 flex-grow">
                  <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <ShieldCheck className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-slate-600 mb-6 line-clamp-3">
                    {course.shortDescription}
                  </p>
                  <div className="flex items-center text-sm font-medium text-slate-500 bg-slate-50 inline-flex px-3 py-1 rounded-md">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Duration: {course.duration}
                  </div>
                </div>
                <div className="px-8 py-5 border-t border-slate-100 bg-slate-50 mt-auto">
                  <Link
                    to={`/courses/${course.id}`}
                    className="text-blue-600 font-bold flex items-center justify-between group-hover:text-blue-700"
                  >
                    View Course Details
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/courses"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-blue-600 text-blue-600 font-bold rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
            >
              View All Courses
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Start Your Safety Career?</h2>
          <p className="text-xl text-blue-200 mb-10 max-w-2xl mx-auto">
            Enroll today at HSE Academy Nowshera and take the first step towards a rewarding career in Occupational Health and Safety.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Link
              to="/contact"
              className="bg-white text-blue-900 px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl w-full sm:w-auto"
            >
              Enroll Now
            </Link>
            <a
              href="tel:+923121919645"
              className="flex items-center justify-center bg-transparent border-2 border-white text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition-colors w-full sm:w-auto"
            >
              <PhoneCall className="w-5 h-5 mr-3" />
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
