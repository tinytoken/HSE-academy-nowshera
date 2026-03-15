import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, BookOpen, ArrowRight, Clock, Users, Briefcase } from 'lucide-react';
import { courses } from '../data/courses';
import SEO from '../components/SEO';

export default function Courses() {
  return (
    <>
      <SEO
        title="All Safety Courses | HSE Academy Nowshera"
        description="Explore our wide range of occupational health and safety courses including NEBOSH, IOSH, OSHA, NVQ, and OTHM diplomas in Nowshera."
        keywords="Safety Courses Nowshera, NEBOSH Course Nowshera, IOSH Course Nowshera, OSHA Course Nowshera, Safety Diploma Nowshera"
      />

      {/* Page Header */}
      <div className="bg-blue-900 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Safety Courses</h1>
          <p className="text-lg text-blue-200 max-w-2xl mx-auto">
            Discover internationally recognized certifications to advance your career in Occupational Health and Safety.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all group flex flex-col h-full"
              >
                <div className="p-8 flex-grow">
                  <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <ShieldCheck className="w-7 h-7" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                    <Link to={`/courses/${course.id}`}>{course.title}</Link>
                  </h2>
                  <p className="text-slate-600 mb-6 line-clamp-3">
                    {course.shortDescription}
                  </p>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-sm font-medium text-slate-500">
                      <Clock className="w-4 h-4 mr-3 text-blue-500" />
                      Duration: {course.duration}
                    </div>
                    <div className="flex items-start text-sm font-medium text-slate-500">
                      <Users className="w-4 h-4 mr-3 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{course.whoShouldTake}</span>
                    </div>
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
        </div>
      </div>
    </>
  );
}
