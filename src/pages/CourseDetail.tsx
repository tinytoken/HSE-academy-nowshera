import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, Clock, Users, Briefcase, CheckCircle2, ArrowRight, PhoneCall } from 'lucide-react';
import { courses } from '../data/courses';
import SEO from '../components/SEO';

export default function CourseDetail() {
  const { courseId } = useParams<{ courseId: string }>();
  const course = courses.find(c => c.id === courseId);

  if (!course) {
    return <Navigate to="/courses" replace />;
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": course.title,
    "description": course.overview,
    "provider": {
      "@type": "Organization",
      "name": "HSE Academy Nowshera",
      "sameAs": "https://hseacademynowshera.com"
    }
  };

  return (
    <>
      <SEO
        title={`${course.title} in Nowshera | HSE Academy`}
        description={course.shortDescription}
        keywords={`${course.title} Nowshera, Safety Courses Nowshera, HSE Institute Nowshera`}
        schema={schema}
      />

      {/* Page Header */}
      <div className="bg-blue-900 text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-center mb-6">
            <Link to="/courses" className="text-blue-300 hover:text-white flex items-center text-sm font-medium transition-colors">
              <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
              Back to Courses
            </Link>
          </div>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-20 h-20 bg-blue-800 rounded-2xl flex items-center justify-center shrink-0 shadow-lg border border-blue-700">
              <ShieldCheck className="w-10 h-10 text-blue-200" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{course.title}</h1>
              <p className="text-xl text-blue-200 max-w-3xl leading-relaxed">
                {course.shortDescription}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left Column - Details */}
            <div className="lg:w-2/3 space-y-12">
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-slate-100"
              >
                <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                  <ShieldCheck className="w-6 h-6 text-blue-600 mr-3" />
                  Course Overview
                </h2>
                <p className="text-slate-700 leading-relaxed text-lg">
                  {course.overview}
                </p>
              </motion.section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
                >
                  <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 mr-3" />
                    Benefits of Certification
                  </h2>
                  <ul className="space-y-4">
                    {course.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0 mt-0.5" />
                        <span className="text-slate-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </motion.section>

                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
                >
                  <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                    <Briefcase className="w-6 h-6 text-amber-600 mr-3" />
                    Career Opportunities
                  </h2>
                  <ul className="space-y-4">
                    {course.careerOpportunities.map((career, index) => (
                      <li key={index} className="flex items-start">
                        <ArrowRight className="w-5 h-5 text-amber-500 mr-3 shrink-0 mt-0.5" />
                        <span className="text-slate-700 font-medium">{career}</span>
                      </li>
                    ))}
                  </ul>
                </motion.section>
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="lg:w-1/3">
              <div className="sticky top-32 space-y-8">
                {/* Course Info Card */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100"
                >
                  <h3 className="text-xl font-bold text-slate-900 mb-6">Course Information</h3>
                  
                  <div className="space-y-6 mb-8">
                    <div className="flex items-start">
                      <Clock className="w-6 h-6 text-blue-600 mr-4 shrink-0" />
                      <div>
                        <div className="text-sm text-slate-500 font-medium mb-1">Duration</div>
                        <div className="text-slate-900 font-bold">{course.duration}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Users className="w-6 h-6 text-blue-600 mr-4 shrink-0" />
                      <div>
                        <div className="text-sm text-slate-500 font-medium mb-1">Who Should Take</div>
                        <div className="text-slate-700 text-sm leading-relaxed">{course.whoShouldTake}</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Link
                      to="/contact"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl font-bold text-center flex items-center justify-center transition-colors shadow-lg shadow-blue-600/30"
                    >
                      Enroll Now
                    </Link>
                    <a
                      href="tel:+923121919645"
                      className="w-full bg-slate-100 hover:bg-slate-200 text-slate-900 px-6 py-4 rounded-xl font-bold text-center flex items-center justify-center transition-colors border border-slate-200"
                    >
                      <PhoneCall className="w-5 h-5 mr-2" />
                      Call for Details
                    </a>
                  </div>
                </motion.div>

                {/* Need Help Card */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="bg-blue-900 p-8 rounded-3xl text-white text-center"
                >
                  <h3 className="text-xl font-bold mb-4">Need Help Choosing?</h3>
                  <p className="text-blue-200 mb-6 text-sm leading-relaxed">
                    Not sure if {course.title} is right for you? Our career counselors are here to help you make the best decision.
                  </p>
                  <Link
                    to="/contact"
                    className="inline-block border-2 border-white text-white px-6 py-2 rounded-lg font-bold hover:bg-white hover:text-blue-900 transition-colors"
                  >
                    Contact Counselor
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
