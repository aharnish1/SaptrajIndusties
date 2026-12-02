import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useParams, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import aboutBg from "../assets/aboutBg.jpeg";
import Card from '../components/UI/Card';
import { projectsAPI } from '../services/api';
import { resolveImageUrl } from '../utils/imageUrl';

// Canonical project categories used across the public website.
// Slugs are SEO-friendly and map to the exact category strings stored in MongoDB.
const PROJECT_CATEGORIES = [
  { name: 'Automation', slug: 'automation' },
{ name: 'Car Parking', slug: 'car-parking' },
{ name: 'Earth moving & Construction', slug: 'earth-moving-construction' },
{ name: 'Electrical Transformer', slug: 'electrical-transformer' },
{ name: 'Packaging & Special Purpose Machines (SPM)', slug: 'packaging-special-purpose-machines' },
{ name: 'General Heavy Engineering & Industrial Manufacturing', slug: 'general-heavy-engineering-industrial-manufacturing' },
{ name: 'Mining Sector', slug: 'mining-sector' },
];

const categoryDescriptions = {
 'automation': 'Industrial automation systems, control panels, and robotic integration for manufacturing efficiency.',
'car-parking': 'Automated and semi-automated car parking systems, stackers, and multi-level parking solutions.',
'earth-moving-construction': 'Heavy-duty earth moving equipment, construction machinery, and structural fabrication solutions.',
'electrical-transformer': 'Electrical transformer fabrication, panels, and power distribution solutions for industrial applications.',
'packaging-special-purpose-machines': 'Custom packaging machinery and special purpose machines designed for specific industrial production needs.',
'general-heavy-engineering-industrial-manufacturing': 'Heavy engineering, industrial manufacturing, custom fabricated equipment, machinery, and engineered solutions for diverse industrial applications.',
'mining-sector': 'Heavy-duty fabricated equipment, industrial structures, machinery components, and engineering solutions for mining operations and material handling applications.',
};

const ProjectCategory = () => {
  const params = useParams();
  const categorySlug = params.categorySlug || params.projectId;
  const location = useLocation();

  const [projects, setProjects] = useState([]);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const findCategory = PROJECT_CATEGORIES.find(c => c.slug === categorySlug);
    setCategory(findCategory);
  }, [categorySlug]);

  // Fetch projects for the selected category
  useEffect(() => {
    if (!category) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await projectsAPI.getAll({
          category: category.name,
          limit: 50,
        });

        const projectsData = response?.data?.data || response?.data || [];
        setProjects(Array.isArray(projectsData) ? projectsData : []);
      } catch (err) {
        console.error('Error fetching category projects:', err);
        setError(err?.response?.data?.message || 'Failed to load projects');
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [category]);

  if (loading) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-deep-black">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading projects...</p>
        </div>
      </div>
    );
  }

  // Invalid category slug
  if (!category) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-deep-black">
        <div className="text-center py-20">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4">
            Category Not Found
          </h1>
          <p className="text-gray-400 mb-8">
            The requested project category does not exist.
          </p>
          <Link
            to="/projects"
            className="px-6 py-3 bg-accent-primary text-deep-black font-bold rounded hover:bg-yellow-400 transition-colors"
          >
            Back to Projects
          </Link>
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
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-primary hover:text-accent-primary/80 transition-colors mb-6"
          >
            <ArrowLeft size={14} /> Back to Projects
          </Link>
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4">
            {category.name}
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            {categoryDescriptions[categorySlug] || 'Explore our projects in this category.'}
          </p>
        </div>
      </div>

      {/* PROJECT GRID */}
      <section className="py-20 md:py-24 bg-deep-black">
        <div className="container mx-auto px-4 sm:px-6 md:px-12">
          {projects.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">
                No projects found in {category.name} yet.
              </p>
              <Link
                to="/projects"
                className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-primary hover:text-accent-primary/80 transition-colors"
              >
                <ArrowLeft size={14} /> Back to Projects
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={project._id || project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link
                    to={`/projects/${project._id || project.id}`}
                    state={{ from: location }}
                    className="block group"
                  >
                    <Card className="hover:border-accent-primary/50 transition-all duration-300 cursor-pointer">
                      <div className="aspect-video bg-[#111] mb-6 flex items-center justify-center border border-[#222] overflow-hidden relative rounded-lg">
                        {resolveImageUrl(project.image) ? (
                          <img
                            src={resolveImageUrl(project.image)}
                            alt={project.title}
                            className="w-full h-full object-cover"
                            onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }}
                          />
                        ) : (
                          <div className="text-gray-600 font-mono text-xs uppercase">
                            [PROJECT IMAGE]
                          </div>
                        )}
                      </div>
                      <h3 className="text-xl font-heading font-bold text-white mb-2 break-words">
                        {project.title}
                      </h3>
                      <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                        {project.description}
                      </p>
                      <div className="flex items-center justify-between gap-3 flex-wrap">
                        <span className="text-xs font-medium text-accent-primary">
                          {project.category}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full border ${project.status === 'Active' ? 'bg-green-900/40 text-green-300 border-green-700' : 'bg-gray-700 text-gray-300 border-gray-600'}`}>
                          {project.status}
                        </span>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProjectCategory;
