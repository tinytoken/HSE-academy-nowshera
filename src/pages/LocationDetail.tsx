import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { locations } from '../data/locations';
import { courses } from '../data/courses';
import SEO from '../components/SEO';

export default function LocationDetail() {
  const { locationId } = useParams<{ locationId: string }>();
  const location = locations.find(l => l.id === locationId);

  if (!location) {
    return <Navigate to="/" replace />;
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "HSE Academy Nowshera",
    "description": location.description,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "2nd Floor, Opposite Flying Coach Adda, Allah Ho Akbar Plaza",
      "addressLocality": location.city,
      "addressRegion": "KPK",
      "postalCode": "24110",
      "addressCountry": "PK"
    },
    "telephone": "+923121919645"
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `What safety courses are available in ${location.city}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `We offer a wide range of safety courses in ${location.city} including NEBOSH IGC, IOSH Managing Safely, OSHA 30 Hours, NVQ Level 3 & 6, and various OTHM safety diplomas.`
        }
      },
      {
        "@type": "Question",
        "name": `Where is HSE Academy located in ${location.city}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `HSE Academy is located at 2nd Floor, Opposite Flying Coach Adda, Allah Ho Akbar Plaza, ${location.city}, KPK, Pakistan.`
        }
      },
      {
        "@type": "Question",
        "name": "Are the certifications internationally recognized?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, our certifications like NEBOSH, IOSH, and OSHA are globally recognized and highly valued by employers worldwide."
        }
      }
    ]
  };

  return (
    <>
      <SEO
        title={`${location.title} | Best HSE Institute`}
        description={location.description}
        keywords={location.keywords.join(', ')}
        schema={{ ...schema, ...faqSchema }}
      />

      {/* Page Header */}
      <div className="bg-blue-900 text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1577495508048-b635879837f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt={`${location.city} Cityscape`}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-blue-900/80 mix-blend-multiply"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-blue-800 rounded-full mb-6 border border-blue-700">
            <MapPin className="w-6 h-6 text-blue-200 mr-2" />
            <span className="text-blue-100 font-semibold tracking-wider uppercase text-sm">Location: {location.city}</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">{location.title}</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            {location.description}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Left Content */}
            <div className="lg:w-2/3 space-y-12">
              <section className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-slate-100">
                <h2 className="text-3xl font-bold text-slate-900 mb-6">
                  Premier Health and Safety Training in {location.city}
                </h2>
                <div className="prose prose-lg text-slate-600 max-w-none">
                  <p>
                    Are you looking to build a rewarding career in Occupational Health and Safety? HSE Academy is the leading provider of <strong>safety courses in {location.city}</strong>. We offer comprehensive training programs designed to equip you with the knowledge and practical skills required to excel as a safety professional.
                  </p>
                  <p>
                    Our institute in {location.city} provides a conducive learning environment with state-of-the-art facilities and experienced trainers. Whether you are a beginner looking to enter the HSE field or an experienced professional seeking advanced certifications, we have the right course for you.
                  </p>
                  
                  <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">The Importance of HSE Training in {location.city}</h3>
                  <p>
                    As industries in {location.city} and across Pakistan continue to grow, the demand for qualified health and safety professionals has never been higher. Companies are increasingly recognizing the importance of maintaining a safe working environment to protect their employees, comply with legal regulations, and improve overall productivity. By enrolling in our <strong>safety diploma in {location.city}</strong>, you position yourself as a valuable asset to any organization.
                  </p>
                  <p>
                    Our training programs cover a wide spectrum of industries, including construction, manufacturing, oil and gas, and general industry. We ensure that our curriculum is up-to-date with the latest international standards and local regulations.
                  </p>

                  <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Why Choose Our Institute in {location.city}?</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start"><CheckCircle2 className="w-6 h-6 text-emerald-500 mr-3 shrink-0" /><span><strong>Expert Instructors:</strong> Learn from industry veterans with years of practical experience in HSE management.</span></li>
                    <li className="flex items-start"><CheckCircle2 className="w-6 h-6 text-emerald-500 mr-3 shrink-0" /><span><strong>Global Recognition:</strong> Our courses, including the <strong>NEBOSH Course in {location.city}</strong> and <strong>IOSH Course in {location.city}</strong>, are recognized worldwide.</span></li>
                    <li className="flex items-start"><CheckCircle2 className="w-6 h-6 text-emerald-500 mr-3 shrink-0" /><span><strong>Practical Approach:</strong> We focus on real-world applications of safety principles, ensuring you are job-ready from day one.</span></li>
                    <li className="flex items-start"><CheckCircle2 className="w-6 h-6 text-emerald-500 mr-3 shrink-0" /><span><strong>Career Support:</strong> We provide comprehensive guidance, from CV building to interview preparation, to help you secure the best HSE jobs.</span></li>
                    <li className="flex items-start"><CheckCircle2 className="w-6 h-6 text-emerald-500 mr-3 shrink-0" /><span><strong>Modern Facilities:</strong> Our training center in {location.city} is equipped with the latest technology to facilitate an optimal learning experience.</span></li>
                  </ul>

                  <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Our Comprehensive Course Offerings</h3>
                  <p>
                    At HSE Academy, we understand that different career paths require different qualifications. That's why we offer a diverse portfolio of courses. If you are looking for a foundational understanding, the <strong>IOSH Managing Safely Course</strong> is an excellent starting point. For those aiming for a globally recognized benchmark, the <strong>NEBOSH IGC Course</strong> is highly recommended.
                  </p>
                  <p>
                    We also offer specialized training such as the <strong>OSHA Course in {location.city}</strong>, which is crucial for those in the construction and general industries. Furthermore, our NVQ and OTHM diplomas provide competence-based and academic pathways for senior safety professionals.
                  </p>
                </div>
              </section>

              {/* Popular Courses in this Location */}
              <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-8">Top Safety Courses in {location.city}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {courses.slice(0, 4).map((course, index) => (
                    <motion.div
                      key={course.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-white p-6 rounded-2xl border border-slate-200 hover:shadow-lg transition-all group"
                    >
                      <div className="flex items-start mb-4">
                        <div className="bg-blue-50 p-3 rounded-xl text-blue-600 mr-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <ShieldCheck className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                            <Link to={`/courses/${course.id}`}>{course.title}</Link>
                          </h3>
                          <div className="text-sm text-slate-500 mt-1">Duration: {course.duration}</div>
                        </div>
                      </div>
                      <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                        {course.shortDescription}
                      </p>
                      <Link
                        to={`/courses/${course.id}`}
                        className="text-blue-600 font-bold text-sm flex items-center group-hover:text-blue-700"
                      >
                        Learn More <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-8 text-center">
                  <Link
                    to="/courses"
                    className="inline-flex items-center justify-center px-6 py-3 border-2 border-blue-600 text-blue-600 font-bold rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    View All Courses
                  </Link>
                </div>
              </section>

              {/* FAQs */}
              <section className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-slate-100">
                <h2 className="text-2xl font-bold text-slate-900 mb-8">Frequently Asked Questions</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0 mt-0.5" />
                      What safety courses are available in {location.city}?
                    </h3>
                    <p className="text-slate-600 pl-8">
                      We offer a wide range of safety courses in {location.city} including NEBOSH IGC, IOSH Managing Safely, OSHA 30 Hours, NVQ Level 3 & 6, and various OTHM safety diplomas.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0 mt-0.5" />
                      Where is HSE Academy located in {location.city}?
                    </h3>
                    <p className="text-slate-600 pl-8">
                      HSE Academy is located at 2nd Floor, Opposite Flying Coach Adda, Allah Ho Akbar Plaza, {location.city}, KPK, Pakistan.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0 mt-0.5" />
                      Are the certifications internationally recognized?
                    </h3>
                    <p className="text-slate-600 pl-8">
                      Yes, our certifications like NEBOSH, IOSH, and OSHA are globally recognized and highly valued by employers worldwide.
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Sidebar */}
            <div className="lg:w-1/3">
              <div className="sticky top-32 space-y-8">
                {/* Contact Card */}
                <div className="bg-blue-900 p-8 rounded-3xl text-white shadow-xl">
                  <h3 className="text-2xl font-bold mb-6">Visit Our Institute</h3>
                  <div className="space-y-6 mb-8">
                    <div className="flex items-start">
                      <MapPin className="w-6 h-6 text-blue-300 mr-4 shrink-0 mt-1" />
                      <div>
                        <div className="font-semibold mb-1">Address</div>
                        <div className="text-blue-100 text-sm leading-relaxed">
                          2nd Floor, Opposite Flying Coach Adda,<br />
                          Allah Ho Akbar Plaza,<br />
                          {location.city}, KPK, Pakistan, 24110
                        </div>
                      </div>
                    </div>
                  </div>
                  <Link
                    to="/contact"
                    className="block w-full bg-white text-blue-900 text-center py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors"
                  >
                    Get Directions
                  </Link>
                </div>

                {/* Keywords Tag Cloud (SEO) */}
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Popular Searches</h3>
                  <div className="flex flex-wrap gap-2">
                    {location.keywords.map((keyword, index) => (
                      <span key={index} className="bg-slate-100 text-slate-600 text-xs font-medium px-3 py-1.5 rounded-full">
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
