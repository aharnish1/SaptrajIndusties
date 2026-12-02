import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  Clock,
  Users,
  Target,
  CheckCircle,
  Star,
  Download,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Zap,
  Settings,
  Wrench,
  Package,
  Cpu,
  Factory,
  Shield,
  Gauge,
  Cog,
  Hammer,
  Sparkles,
  Paintbrush,
  BrushCleaning,
  GaugeIcon
} from 'lucide-react';
import Button from './UI/Button';
import ServiceHero3D from './services/ServiceHero3D';
import laserCutting3 from '../assets/infrastructurePhotoes/laserCutting3.jpeg';
import CNCBending1 from '../assets/infrastructurePhotoes/CNCBending1.jpeg';
import Assembly1 from '../assets/infrastructurePhotoes/Assembly1.jpeg';
import CompleteWork1 from '../assets/infrastructurePhotoes/CompleteWork1.jpeg';
import Painting1 from '../assets/infrastructurePhotoes/Painting1.jpeg';
import Raw1 from '../assets/infrastructurePhotoes/Raw1.jpeg';
import Raw2 from '../assets/infrastructurePhotoes/Raw2.jpeg';
import SandBlasting1 from '../assets/infrastructurePhotoes/SandBlasting1.jpeg';
import Scrap1 from '../assets/infrastructurePhotoes/Scrap1.jpeg';
import Welding from '../assets/infrastructurePhotoes/Welding.png';

// Service data with comprehensive information
const serviceData = {
 'cnc-laser-cutting': {
    id: 'cnc-laser-cutting',
    title: 'CNC Laser Cutting',
    subtitle: 'Advanced Precision Cutting Technology',
    tagline: 'Precision Cutting Technology',
    description: 'Advanced CNC laser cutting services delivering unparalleled precision and speed for complex metal fabrication projects.',
    heroImage: laserCutting3,
    feature: [
      'Bed Size: 6.5m * 2.5m',
      '0.5mm to 40mm cutting thickness',
      'High-speed cutting up to 35m/min',
      'Complex geometries support',
      'Clean, burr free edges',
      'Automated material handling',
      'Real-time quality monitoring'
    ],
    overview: {
      technology: 'State of the art Bodor Fiber Laser cutting systems with advanced CNC control',
      bedsize: '6.5m*2.5m',
      precision: '0.5mm to 40mm cutting thickness',
      materials: 'Expertise in cutting stainless steel, mild steel, aluminum, brass, and copper',
      quality : 'Smooth, burr-free edges with minimal heat distortion and strict dimensional inspection',
      capacity: 'Cutting capacity up to 40mm thickness with 12kW laser power',
      speed: 'High-speed cutting up to 35m/min for optimal productivity',
      automation: 'Fully automated material handling and nesting optimization'
    },
    capabilities: [
      {
        icon: Target,
        title: 'Precision Cutting',
        description: 'Ultra-precise cutting for complex geometries',
        features: ['Complex geometries', 'Clean edges', 'No material distortion']
      },
      {
        icon: Zap,
        title: 'High-Speed Processing',
        description: 'Rapid cutting speeds with optimized nesting for maximum efficiency',
        features: ['35m/min speed', 'Automated nesting', 'Quick setup', 'Continuous operation']
      },
      {
        icon: Shield,
        title: 'Quality Assurance',
        description: 'Rigorous quality control with inspection and certification',
        features: ['ISO standards', 'Quality inspection', 'Material testing', 'Documentation']
      },
      {
        icon: Cog,
        title: 'Advanced Technology',
        description: 'Latest fiber laser technology with intelligent control systems',
        features: ['12kW power', 'CNC control', 'Auto-focus', 'Real-time monitoring']
      }
    ],
    materials: [
      { name: 'Stainless Steel', thickness: '0.5mm - 25mm', applications: 'Food equipment, architectural panels' },
      { name: 'Mild Steel', thickness: '0.5mm - 25mm', applications: 'Structural components, machinery parts' },
      { name: 'Aluminum', thickness: '0.5mm - 15mm', applications: 'Aerospace, automotive, decorative' },
      { name: 'Brass & Copper', thickness: '0.5mm - 10mm', applications: 'Electrical components, decorative items' }
    ],
    industries: [
      { name: 'Automotive', applications: 'Body panels, chassis components, decorative trim' },
      { name: 'Aerospace', applications: 'Precision parts, structural components, brackets' },
      { name: 'Architecture', applications: 'Facade panels, decorative elements, structural components' },
      { name: 'Electronics', applications: 'Enclosures, heat sinks, precision components' }
    ],
    process: [
      {
        step: 1,
        title: 'Design & Programming',
        description: 'CAD design conversion to CNC programs with optimal nesting'
      },
      {
        step: 2,
        title: 'Material Preparation',
        description: 'Material selection, cleaning, and positioning on cutting bed'
      },
      {
        step: 3,
        title: 'Laser Cutting',
        description: 'Precision cutting with real-time monitoring and quality control'
      },
      {
        step: 4,
        title: 'Quality Inspection',
        description: 'Dimensional inspection and quality verification'
      },
      {
        step: 5,
        title: 'Finishing & Delivery',
        description: 'Deburring, finishing, and timely delivery'
      }
    ],
    features: [
  {
    icon: Gauge,
    title: 'Bed Size',
    description: '6.5m * 2.5m'
  },
  {
    icon: Target,
    title: 'Cutting Thickness',
    description: '0.5mm to 40mm'
  },
  {
    icon: Zap,
    title: '12kW Laser Power',
    description: 'High-power cutting for thick materials and fast processing'
  },
  {
    icon: Clock,
    title: '24/7 Operation',
    description: 'Continuous operation for urgent project requirements'
  }
],
    stat: [
      { value: '0.5 - 40mm', label: 'Cutting Thickness' },
      { value: '6.5m * 2.5m', label: 'Bed Size' },
      { value: '35m/min', label: 'Cutting Speed' },
      { value: '500+', label: 'Projects Completed' }
    ]
  },
  'cnc-bending': {
    id: 'cnc-bending',
    title: 'CNC Bending',
    subtitle: 'Precision Metal Forming Technology',
    tagline: 'Precision Metal Forming',
    description: 'Advanced CNC bending services ensuring perfect angles and tight tolerances for sheet metal fabrication.',
    heroImage: CNCBending1,
    model: '/models/cnc-bending-machine.glb',
    feature: [
      'CNC press bed machine with 6m bed size',
      '400 ton bending capacity',
      'Complex bend sequences',
      'Automated angle compensation',
      'Multi-axis control'
    ],
    overview: {
      technology: 'Advanced CNC press brakes with precision control systems',
      precision: '±0.5mm angle accuracy for complex bending operations',
      materials: 'Expertise in bending stainless steel, mild steel, aluminum alloys',
      capacity: 'Bending capacity up to 4m length with 200 tons pressure',
      tooling: 'Extensive tooling library for various bend radii and profiles',
      automation: 'CNC programming with automatic angle compensation',
      quality: ' Accurate bend consistency with comprehensive dimensional and angle verification '
    },
    capabilities: [
      {
  icon: Target,
  title: 'CNC Press Bed',
  description: 'CNC press bed machine with 6m bed size',
  features: ['6m bed size']
},
      {
        icon: Hammer,
        title: 'Heavy Capacity',
        description: 'High-capacity bending for thick materials and large parts',
        features: ['400 ton capacity', '6m length', 'Thick materials', 'Large parts']
      },
      {
        icon: Cog,
        title: 'Advanced Tooling',
        description: 'Comprehensive tooling library for various applications',
        features: ['Extensive tooling', 'Custom tools', 'Quick changeover', 'Versatile profiles']
      },
      {
        icon: Shield,
        title: 'Quality Control',
        description: 'Rigorous quality inspection and process validation',
        features: ['Angle verification', 'Quality checks', 'Process control', 'Documentation']
      }
    ],
    materials: [
      { name: 'Stainless Steel', thickness: '0.5mm - 6mm', applications: 'Enclosures, brackets, decorative' },
      { name: 'Mild Steel', thickness: '0.5mm - 8mm', applications: 'Structural components, machinery' },
      { name: 'Aluminum', thickness: '0.5mm - 6mm', applications: 'Aerospace, automotive components' },
      { name: 'Galvanized Steel', thickness: '0.5mm - 4mm', applications: 'Outdoor structures, enclosures' }
    ],
    industries: [
      { name: 'Automotive', applications: 'Brackets, reinforcements, structural components' },
      { name: 'Construction', applications: 'Structural components, framing systems' },
      { name: 'Manufacturing', applications: 'Machine enclosures, safety guards' },
      { name: 'Electronics', applications: 'Cabinet frames, mounting brackets' }
    ],
    process: [
      {
        step: 1,
        title: 'Design & Programming',
        description: 'Bend sequence planning and CNC programming'
      },
      {
        step: 2,
        title: 'Tool Selection',
        description: 'Optimal tool selection based on material and geometry'
      },
      {
        step: 3,
        title: 'Setup & Calibration',
        description: 'Machine setup and angle calibration'
      },
      {
        step: 4,
        title: 'Precision Bending',
        description: 'CNC-controlled bending with real-time monitoring'
      },
      {
        step: 5,
        title: 'Quality Inspection',
        description: 'Angle verification and final quality checks'
      }
    ],
    features: [
      {
        icon: Award,
        title: 'ISO 9001:2015 Certified',
        description: 'Internationally recognized quality management system'
      },
      {
        icon: Gauge,
        title: '±0.5° Accuracy',
        description: 'Precision angle control for tight tolerances'
      },
      {
        icon: Hammer,
        title: '400 Ton Capacity',
        description: 'High-capacity bending for heavy-duty applications'
      },
      {
        icon: Cog,
        title: 'Advanced CNC',
        description: 'State-of-the-art CNC control systems'
      }
    ],
    stat: [
      { value: '±0.5°', label: 'Angle Accuracy' },
      { value: '400 tons', label: 'Bending Capacity' },
      { value: '6m', label: 'Max Length' },
      { value: '300+', label: 'Projects Completed' }
    ]
  },
  'fabrication': {
    id: 'fabrication',
    title: 'Fabrication',
    subtitle: 'Industrial Fabrication Technology',
    tagline: 'Industrial Fabrication Solutions',
    description: 'Expert industrial fabrication services by certified professionals for high-strength assemblies, including MIG and arc welding, cutting, forming, and assembly.',
    heroImage: Welding,
    model: '/models/welding-machine.glb',
    feature: [
      'AWS D1.1 certified',
      '50mm material thickness',
      '100% quality pass rate',
      'High-strength joints',
      'Non-destructive testing',
      'Certified welders'
    ],
    overview: {
      technology: 'Advanced MIG and arc welding equipment with certified welders',
      quality: 'AWS D1.1 certified welding procedures and qualified personnel',
      precision : 'High-strength welds with consistent penetration and dimensional accuracy ',
      automation : 'Semi-automatic MIG welding systems for efficient and repeatable production',
      materials: 'Expertise in welding carbon steel, stainless steel, aluminum alloys',
      capacity: 'Welding capacity for structural components and heavy assemblies',
      inspection: 'Non-destructive testing and quality verification',
      safety: 'Comprehensive safety protocols and quality assurance'
    },
    capabilities: [
      {
        icon: Sparkles,
        title: 'Certified Welding',
        description: 'AWS certified welding procedures and qualified personnel',
        features: ['AWS D1.1 certified', 'Qualified welders', 'Proven procedures', 'Quality assurance']
      },
      {
        icon: Shield,
        title: 'Quality Control',
        description: 'Rigorous inspection and testing protocols',
        features: ['NDT testing', 'Visual inspection', 'Weld verification', 'Documentation']
      },
      {
        icon: Hammer,
        title: 'Heavy Capacity',
        description: 'Welding capacity for large structural assemblies',
        features: ['Heavy components', 'Structural welding', 'Large assemblies', 'Industrial strength']
      },
      {
        icon: Target,
        title: 'Precision Welding',
        description: 'Accurate welding with proper penetration and fusion',
        features: ['Proper penetration', 'Quality fusion', 'Strong joints', 'Durable results']
      }
    ],
    materials: [
      { name: 'Carbon Steel', thickness: '1mm - 50mm', applications: 'Structural components, machinery' },
      { name: 'Stainless Steel', thickness: '1mm - 30mm', applications: 'Food equipment, architectural' },
      { name: 'Aluminum', thickness: '1mm - 20mm', applications: 'Lightweight structures, marine' },
      { name: 'Alloy Steel', thickness: '1mm - 40mm', applications: 'High-strength components' }
    ],
    industries: [
      { name: 'Construction', applications: 'Structural steel, building frameworks' },
      { name: 'Manufacturing', applications: 'Machine frames, industrial equipment' },
      { name: 'Infrastructure', applications: 'Bridges, platforms, support structures' },
      { name: 'Energy', applications: 'Power plant equipment, renewable energy' }
    ],
    process: [
      {
        step: 1,
        title: 'Joint Preparation',
        description: 'Material preparation and joint design'
      },
      {
        step: 2,
        title: 'Welding Setup',
        description: 'Equipment setup and parameter configuration'
      },
      {
        step: 3,
        title: 'Welding Execution',
        description: 'Certified welding with proper procedures'
      },
      {
        step: 4,
        title: 'Inspection',
        description: 'Quality inspection and testing'
      },
      {
        step: 5,
        title: 'Finishing',
        description: 'Post-weld treatment and finishing'
      }
    ],
    features: [
      {
        icon: Award,
        title: 'AWS D1.1 Certified',
        description: 'American Welding Society certified procedures'
      },
      {
        icon: Users,
        title: 'Certified Welders',
        description: 'Highly qualified and experienced welding personnel'
      },
      {
        icon: Shield,
        title: 'Quality Testing',
        description: 'Comprehensive non-destructive testing'
      },
      {
        icon: Target,
        title: 'Strong Joints',
        description: 'High-strength welds for critical applications'
      }
    ],
    stat: [
      { value: 'AWS D1.1', label: 'Certification' },
      { value: '50mm', label: 'Max Thickness' },
      { value: '100%', label: 'Quality Pass Rate' },
      { value: '400+', label: 'Projects Completed' }
    ]
  },
  'painting-shot-blasting': {
    id: 'painting-shot-blasting',
    title: 'Painting & Shot Blasting',
    subtitle: 'Industrial Surface Preparation & Finishing',
    tagline: 'Surface Protection. Precision Finish.',
    description: 'Comprehensive industrial shot blasting and painting services for fabricated components, machinery, structural steel, and industrial equipment. We deliver reliable surface preparation, enhanced corrosion resistance, and high-quality finishes for demanding industrial applications.',
    heroImage: Painting1,
    model: '/models/painting-machine.glb',

    feature: [
      'Industrial shot blasting',
      'Surface rust and scale removal',
      'Industrial spray painting',
      'Surface preparation',
      'Protective coating application',
      'Uniform and durable finishes'
    ],

    overview: {
      technology: 'Industrial shot blasting equipment and professional painting systems for effective surface preparation and high-quality finishing.',
      precision: 'Consistent surface preparation and uniform coating application for reliable adhesion and finish quality.',
      materials: 'Surface treatment and coating expertise for mild steel, structural steel, fabricated components, machinery, and industrial equipment.',
      capacity: 'Industrial surface preparation and painting for large structures, heavy fabricated assemblies, machinery, and customized components.',
      automation: 'Efficient blasting and painting processes designed for consistent results, productivity, and quality finishing.',
      quality: 'Careful inspection of surface cleanliness, coating uniformity, adhesion, and final finish quality.'
    },

    capabilities: [
      {
        icon: Paintbrush,
        title: 'Industrial Painting',
        description: 'Professional industrial painting solutions providing durable finishes and reliable protection for fabricated products and machinery.',
        features: [
          'Uniform paint application',
          'Durable surface finish',
          'Custom color options',
          'Enhanced product appearance'
        ]
      },
      {
        icon: Shield,
        title: 'Corrosion Protection',
        description: 'Protective coating solutions that help improve resistance against corrosion, moisture, and environmental exposure.',
        features: [
          'Corrosion resistance',
          'Rust protection',
          'Weather resistance',
          'Extended service life'
        ]
      },
      {
        icon: Factory,
        title: 'Shot Blasting',
        description: 'Mechanical surface cleaning to remove rust, scale, contaminants, and old surface residues before coating.',
        features: [
          'Rust and scale removal',
          'Surface cleaning',
          'Improved coating adhesion',
          'Consistent surface preparation'
        ]
      },
      {
        icon: Zap,
        title: 'Surface Finishing',
        description: 'Complete surface preparation and finishing processes for industrial components and fabricated assemblies.',
        features: [
          'Surface conditioning',
          'Pre-paint preparation',
          'Protective coatings',
          'Quality finish inspection'
        ]
      }
    ],

    materials: [
      {
        name: 'Mild Steel',
        thickness: 'All Sizes',
        applications: 'Industrial structures, fabricated products, machinery components'
      },
      {
        name: 'Structural Steel',
        thickness: 'All Sizes',
        applications: 'Structural frameworks, beams, fabricated steel assemblies'
      },
      {
        name: 'Stainless Steel',
        thickness: 'All Sizes',
        applications: 'Industrial components and specialized finishing applications'
      },
      {
        name: 'Heavy Fabricated Parts',
        thickness: 'Custom',
        applications: 'Industrial machinery, equipment, and heavy fabricated structures'
      }
    ],

    industries: [
      {
        name: 'Manufacturing',
        applications: 'Industrial machinery, fabricated components, and production equipment'
      },
      {
        name: 'Construction',
        applications: 'Structural steel, fabricated assemblies, and construction equipment'
      },
      {
        name: 'Automotive',
        applications: 'Automotive structures, industrial components, and equipment'
      },
      {
        name: 'Infrastructure',
        applications: 'Industrial installations, steel structures, and outdoor equipment'
      }
    ],

    process: [
      {
        step: 1,
        title: 'Surface Inspection',
        description: 'Inspection of components to identify rust, scale, contaminants, and surface condition before processing.'
      },
      {
        step: 2,
        title: 'Shot Blasting',
        description: 'Mechanical blasting to remove rust, scale, and impurities while preparing the surface for coating.'
      },
      {
        step: 3,
        title: 'Surface Preparation',
        description: 'Cleaning and preparation of blasted components to ensure suitable conditions for paint application.'
      },
      {
        step: 4,
        title: 'Painting & Coating',
        description: 'Application of industrial paint and protective coatings for uniform coverage and durability.'
      },
      {
        step: 5,
        title: 'Final Quality Inspection',
        description: 'Inspection of finished surfaces for coating consistency, coverage, appearance, and overall quality.'
      }
    ],

    stat: [
      {
        value: '2-in-1',
        label: 'Surface Treatment'
      },
      {
        value: '500+',
        label: 'Projects Completed'
      },
      {
        value: 'Anti-Rust',
        label: 'Surface Protection'
      },
      {
        value: 'Premium',
        label: 'Finish Quality'
      }
    ]
}
};

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const [service, setService] = useState(null);
  const [hoveredCapability, setHoveredCapability] = useState(null);
  const { scrollY } = useScroll();
  const navigate = useNavigate();

  const y = useTransform(scrollY, [0, 300], [0, 50]);

  useEffect(() => {
    const serviceInfo = serviceData[serviceId];
    if (serviceInfo) {
      setService(serviceInfo);
      // Update page title
      document.title = `${serviceInfo.title} - SAPTRAJ Industries`;
    }
  }, [serviceId]);

  if (!service) {
    return (
      <div className="min-h-screen bg-deep-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Service Not Found</h1>
          <p className="text-gray-400 mb-8">The requested service page could not be found.</p>
          <Link to="/services" className="text-industrial-yellow hover:text-yellow-400">
            ← Back to Services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-deep-black">
      <div className="container mx-auto w-full px-5 sm:px-8 md:px-12 lg:px-16 pt-3 ">
  <Link
    to="/services"
    className="
      inline-flex
      items-center
      gap-2

      text-industrial-yellow
      hover:text-yellow-400

      text-sm
      md:text-base

      font-medium

      transition-all
      duration-300
    "
  >
    <span>←</span>
    <span>Back to Services</span>
  </Link>
</div>

      {/* 3D Hero Section */}
      <ServiceHero3D service={service} />

      {/* Service Overview Section */}
      <section className="py-20 bg-gunmetal-gray">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-white mb-6">
                Service Overview
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-industrial-yellow mb-2">Technology</h3>
                  <p className="text-gray-300 leading-relaxed">{service.overview.technology}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-industrial-yellow mb-2">Precision</h3>
                  <p className="text-gray-300 leading-relaxed">{service.overview.precision}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-industrial-yellow mb-2">Materials</h3>
                  <p className="text-gray-300 leading-relaxed">{service.overview.materials}</p>
                </div>
              </div>
            </motion.div>

            {/* Right Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-xl font-semibold text-industrial-yellow mb-2">Capacity</h3>
                <p className="text-gray-300 leading-relaxed">{service.overview.capacity}</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-industrial-yellow mb-2">Automation</h3>
                <p className="text-gray-300 leading-relaxed">{service.overview.automation}</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-industrial-yellow mb-2">Quality</h3>
                <p className="text-gray-300 leading-relaxed">{service.overview.quality}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Capabilities Section */}
      <section className="py-20 bg-deep-black">
        <div className="container mx-auto px-6 md:px-12">

          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Key Capabilities</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Advanced capabilities and technologies that make our {service.title.toLowerCase()} services exceptional
            </p>
          </motion.div>

          {/* Capabilities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.capabilities.map((capability, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                onMouseEnter={() => setHoveredCapability(index)}
                onMouseLeave={() => setHoveredCapability(null)}
                className="relative group"
              >
                <div className="bg-[#0a0a0a] border border-[#333] rounded-2xl p-6 hover:border-industrial-yellow/50 transition-all duration-300 hover:shadow-lg hover:shadow-industrial-yellow/20">

                  {/* Icon */}
                  <motion.div
                    animate={{
                      scale: hoveredCapability === index ? 1.1 : 1,
                      rotate: hoveredCapability === index ? 5 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="w-16 h-16 bg-gradient-to-br from-industrial-yellow to-yellow-400 rounded-xl flex items-center justify-center mb-4"
                  >
                    <capability.icon size={32} className="text-black" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-3">{capability.title}</h3>
                  <p className="text-gray-300 text-sm mb-4">{capability.description}</p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {capability.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-gray-400 text-sm">
                        <CheckCircle size={14} className="text-industrial-yellow" />
                        {typeof feature === 'string' ? feature : feature.title || feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Glow Effect */}
                {hoveredCapability === index && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-industrial-yellow/10 to-transparent pointer-events-none"
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials Section */}
      <section className="py-20 bg-gunmetal-gray">
        <div className="container mx-auto px-6 md:px-12">

          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Materials We Work With</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Expertise in working with various materials for optimal results
            </p>
          </motion.div>

          {/* Materials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.materials.map((material, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-[#0a0a0a] border border-[#333] rounded-xl p-6 hover:border-industrial-yellow/50 transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-white mb-2">{material.name}</h3>
                <p className="text-industrial-yellow font-semibold mb-2">{material.thickness}</p>
                <p className="text-gray-300 text-sm">{material.applications}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served Section */}
      <section className="py-20 bg-deep-black">
        <div className="container mx-auto px-6 md:px-12">

          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Industries We Serve</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Trusted partner for diverse industrial applications
            </p>
          </motion.div>

          {/* Industries Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-[#0a0a0a] border border-[#333] rounded-xl p-6 hover:border-industrial-yellow/50 transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-white mb-2">{industry.name}</h3>
                <p className="text-gray-300 text-sm">{industry.applications}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline Section */}
      <section className="py-20 bg-gunmetal-gray relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,212,0,0.05)_0%,transparent_70%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:60px_60px] opacity-20" />
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">

          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h3 className="text-sm md:text-base tracking-[3px] uppercase text-gray-400 mb-4">
              PROCESS
            </h3>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Our {service.title} Process
            </h2>
            <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Streamlined workflow ensuring precision, efficiency, and quality at every stage
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative max-w-4xl mx-auto">
            {/* Timeline Line */}
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
              className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-industrial-yellow/50 via-industrial-yellow/30 to-industrial-yellow/50 transform -translate-x-1/2 origin-top"
            />

            {/* Process Steps */}
            <div className="space-y-16 md:space-y-24">
              {service.process.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center ${
                                index % 2 !== 0 ? "md:flex-row-reverse" : ""
                                }`}
                >
                  {/* Content Card */}
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                    className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:ml-auto md:pl-8'}`}
                  >
                    <div className="bg-[#0a0a0a] border border-[#333] rounded-2xl p-6 md:p-8 relative overflow-hidden group hover:border-industrial-yellow/50 transition-all duration-300">

                      {/* Glow Effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-industrial-yellow/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {/* Content */}
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-8 h-8 bg-industrial-yellow/20 rounded-full flex items-center justify-center">
                            <span className="text-industrial-yellow font-bold text-sm">{step.step}</span>
                          </div>
                          <div className="h-px bg-industrial-yellow/30 flex-1" />
                        </div>

                        <h3 className="text-xl md:text-2xl font-bold text-white mb-4 group-hover:text-industrial-yellow transition-colors duration-300">
                          {step.title}
                        </h3>

                        <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                          {step.description}
                        </p>
                      </div>

                      {/* Accent Border */}
                      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-industrial-yellow to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </motion.div>

                  {/* Timeline Node */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.2 }}
                    className="absolute left-1/2 transform -translate-x-1/2 z-20"
                  >
                    <div className="relative">
                      {/* Glow */}
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                        className="absolute inset-0 bg-industrial-yellow rounded-full blur-lg opacity-50"
                      />

                      {/* Node */}
                      <div className="relative w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-industrial-yellow to-yellow-400 rounded-full flex items-center justify-center font-bold text-black text-lg md:text-xl shadow-lg shadow-industrial-yellow/30">
                        {step.step}
                      </div>
                    </div>
                  </motion.div>

                  {/* Empty Space for Alternating Layout */}
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:ml-auto' : 'md:pr-10'}`} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features & Stats Section */}
      <section className="pt-20 bg-deep-black">
        <div className="container mx-auto px-6 md:px-12">

          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Why Choose Us</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              What makes our {service.title.toLowerCase()} services exceptional
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {service.feature.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-industrial-yellow to-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-black" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{typeof feature === 'string' ? feature : feature.title || feature}</h3>
                <p className="text-gray-300 text-sm">{typeof feature === 'string' ? feature : (feature.description || 'Precision cutting with advanced technology and quality assurance')}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-deep-black relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-industrial-yellow/10 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,212,0,0.1)_0%,transparent_70%)]" />
        </div>

        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Need {service.title} Solutions?
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Get in touch with our expert team to discuss your specific requirements and discover how we can help you achieve your manufacturing goals.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/quote">
                <Button variant="primary" className="px-8 py-4">
                  Request Quote
                </Button>
              </Link>
              <Link to="/contact-us">
                <Button variant="outline" className="px-8 py-4">
                  Contact Expert
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
