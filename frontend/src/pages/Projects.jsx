import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import aboutBg from "../assets/aboutBg.jpeg";
import { Link } from 'react-router-dom';
import { Cpu, Car, Building, Zap, Factory } from 'lucide-react';
import Card from '../components/UI/Card';

// Canonical project categories used across the public website.
// Slugs are SEO-friendly and map to the exact category strings stored in MongoDB.
const PROJECT_CATEGORIES = [
  {
    name: 'Automation',
    slug: 'automation',
    description: 'Industrial automation systems, control panels, and robotic integration for manufacturing efficiency.',
    icon: Cpu,
  },
  {
    name: 'Car Parking',
    slug: 'car-parking',
    description: 'Automated and semi-automated car parking systems, stackers, and multi-level parking solutions.',
    icon: Car,
  },
  {
    name: 'Earth moving & Construction',
    slug: 'earth-moving-construction',
    description: 'Heavy-duty earth moving equipment, construction machinery, and structural fabrication solutions.',
    icon: Building,
  },
  {
    name: 'Electrical Transformer',
    slug: 'electrical-transformer',
    description: 'Electrical transformer fabrication, panels, and power distribution solutions for industrial applications.',
    icon: Zap,
  },
  {
    name: 'Packaging & Special Purpose Machines (SPM)',
    slug: 'packaging-special-purpose-machines',
    description: 'Custom packaging machinery and special purpose machines designed for specific industrial production needs.',
    icon: Factory,
  },
];

const Projects = () => {
  const [loading, setLoading] = useState(true);

  // Simulate data loading to maintain consistent UX with existing pages
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-deep-black">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading categories...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-hidden">
      {/* HERO */}
      <div
        className="relative py-20 sm:py-28 md:py-40 border-b border-border-subtle bg-cover bg-center"
        style={{ backgroundImage: `url(${aboutBg})` }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative container mx-auto px-4 sm:px-6 md:px-12 text-center z-10">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4">
            Our Projects
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Showcasing our excellence in industrial fabrication and manufacturing across specialized categories.
          </p>
        </div>
      </div>

      {/* CATEGORY GRID */}
      <section className="py-20 md:py-24 bg-deep-black">
        <div className="container mx-auto px-4 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {PROJECT_CATEGORIES.map((category, index) => (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  to={`/projects/${category.slug}`}
                  className="block group"
                >
                  <Card className="hover:border-accent-primary/50 transition-all duration-300">
                    <div className="aspect-video bg-[#111] mb-6 flex items-center justify-center border border-[#222] overflow-hidden relative rounded-lg">
                      <div className="w-16 h-16 bg-accent-primary/10 rounded-lg flex items-center justify-center text-accent-primary group-hover:bg-accent-primary group-hover:text-deep-black transition-all duration-300">
                        <category.icon size={32} fill="currentColor" />
                      </div>
                    </div>
                    <h3 className="text-xl font-heading font-bold text-white mb-2 break-words">
                      {category.name}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3">
                      {category.description}
                    </p>
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-accent-primary">
                      <span>Explore {category.name}</span>
                      <span>→</span>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
