import { motion } from 'framer-motion';
import { Shield, Clock, MapPin } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: 'Term-Based Listings',
    description: 'Every listing is tied to a specific co-op term so you find exactly what you need, when you need it.',
  },
  {
    icon: Shield,
    title: 'Student Verified',
    description: 'Built exclusively for Waterloo and Kitchener students. A community you can trust.',
  },
  {
    icon: MapPin,
    title: 'Hyperlocal Focus',
    description: 'No endless scrolling through irrelevant cities. Every listing is within your campus radius.',
  },
];

export default function MissionSection({ missionImage1, missionImage2 }) {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase">Our Mission</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-3 tracking-tight">
            Making subletting <span className="text-primary">stress-free</span> for students
          </h2>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            We know the struggle. Every 4 months, thousands of Waterloo students scramble to find or fill a sublet.
            TermLease is the platform built to end that chaos.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center mx-auto">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mt-4">{feature.title}</h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Image Row */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden aspect-video"
          >
            <img
              src={missionImage1}
              alt="Students on campus"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden aspect-video"
          >
            <img
              src={missionImage2}
              alt="Modern student housing"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Slogan */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-2xl sm:text-3xl font-light text-foreground tracking-tight">
            "Your next home is <span className="font-bold text-primary">one term away.</span>"
          </p>
        </motion.div>
      </div>
    </section>
  );
}