import { motion } from 'motion/react';
import { Target, Eye, ShieldCheck, Users, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';

export default function About() {
  return (
    <>
      <SEO
        title="About HSE Academy Nowshera | Health & Safety Institute"
        description="Learn about HSE Academy Nowshera, our mission, vision, and why we are the top choice for occupational health and safety training in KPK, Pakistan."
        keywords="About HSE Academy, Safety Institute Nowshera, HSE Trainers Pakistan"
      />

      {/* Page Header */}
      <div className="bg-blue-900 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About HSE Academy</h1>
          <p className="text-lg text-blue-200 max-w-2xl mx-auto">
            Your trusted partner in occupational health and safety education in Nowshera.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
            <div className="lg:w-1/2">
              <img
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="HSE Academy Training"
                className="rounded-2xl shadow-xl w-full object-cover h-[400px]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Who We Are</h2>
              <p className="text-slate-600 mb-6 leading-relaxed text-lg">
                HSE Academy Nowshera is a premier training institute dedicated to providing high-quality education in Occupational Health, Safety, and Environmental Management. Located in the heart of Nowshera, KPK, Pakistan, we serve individuals and organizations striving for excellence in workplace safety.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed text-lg">
                We offer a comprehensive range of national and international certifications, including NEBOSH, IOSH, OSHA, and various specialized safety diplomas. Our goal is to equip our students with the knowledge and practical skills required to build successful careers as safety professionals and to foster a culture of safety in workplaces globally.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="text-3xl font-bold text-blue-600 mb-1">500+</div>
                  <div className="text-sm text-slate-600 font-medium">Certified Students</div>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="text-3xl font-bold text-blue-600 mb-1">15+</div>
                  <div className="text-sm text-slate-600 font-medium">Global Courses</div>
                </div>
              </div>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-blue-50 p-10 rounded-3xl relative overflow-hidden"
            >
              <Target className="w-16 h-16 text-blue-200 absolute top-6 right-6" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4 relative z-10 flex items-center">
                <Target className="w-6 h-6 text-blue-600 mr-3" />
                Our Mission
              </h3>
              <p className="text-slate-700 leading-relaxed relative z-10 text-lg">
                To deliver exceptional health and safety training that empowers individuals to protect lives, prevent workplace accidents, and promote sustainable environmental practices across all industries.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-emerald-50 p-10 rounded-3xl relative overflow-hidden"
            >
              <Eye className="w-16 h-16 text-emerald-200 absolute top-6 right-6" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4 relative z-10 flex items-center">
                <Eye className="w-6 h-6 text-emerald-600 mr-3" />
                Our Vision
              </h3>
              <p className="text-slate-700 leading-relaxed relative z-10 text-lg">
                To be the leading and most trusted occupational health and safety training institute in Pakistan, recognized globally for producing highly competent and ethical safety professionals.
              </p>
            </motion.div>
          </div>

          {/* Why Choose Us */}
          <div className="mb-16">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Choose HSE Academy?</h2>
              <p className="text-lg text-slate-600">
                We don't just teach; we transform careers. Here is why students prefer us for their safety education.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: ShieldCheck,
                  title: "International Recognition",
                  desc: "Our courses are accredited by globally recognized bodies like NEBOSH, IOSH, and OSHA."
                },
                {
                  icon: Users,
                  title: "Expert Trainers",
                  desc: "Learn from industry veterans with extensive practical experience in HSE management."
                },
                {
                  icon: CheckCircle2,
                  title: "High Pass Rates",
                  desc: "Our proven teaching methodologies ensure our students achieve excellent exam results."
                },
                {
                  icon: ShieldCheck,
                  title: "Modern Facilities",
                  desc: "State-of-the-art classrooms equipped with modern training aids for an optimal learning experience."
                },
                {
                  icon: Users,
                  title: "Career Support",
                  desc: "We provide guidance on CV writing, interview preparation, and job placement assistance."
                },
                {
                  icon: CheckCircle2,
                  title: "Flexible Learning",
                  desc: "We offer weekend and evening classes to accommodate working professionals."
                }
              ].map((feature, index) => (
                <div key={index} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <feature.icon className="w-10 h-10 text-blue-600 mb-6" />
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
