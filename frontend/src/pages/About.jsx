import React from 'react';
import aboutBg from "../assets/aboutBg.jpeg";
import { Target, ShieldCheck, CheckCheck, GraduationCap } from 'lucide-react';

// IMPORT VIDEO
const VIDEO = "https://res.cloudinary.com/dtwsq7gdq/video/upload/v1781694341/0615_1_efaa1x.mp4";

// Official Mission objectives (Saptraj Industries LLP)
const MISSION_POINTS = [
  {
    icon: ShieldCheck,
    text: "Develop and maintain the quality culture in our company.",
  },
  {
    icon: CheckCheck,
    text: "Foster customer satisfaction through zero effects and zero defects.",
  },
  {
    icon: GraduationCap,
    text: "Motivate our employees through training and upgrading their skills.",
  },
];

const About = () => {
  return (
    <div className="w-full">

      {/* Hero Section */}
      <div
        className="relative py-20 sm:py-28 md:py-40 border-b border-border-subtle bg-cover bg-center"
        style={{
          backgroundImage: `url(${aboutBg})`,
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="absolute inset-0 industrial-grid opacity-20"></div>

        <div className="relative container mx-auto px-6 md:px-12 text-center z-10">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-text-primary mb-4 steel-heading" data-text="About Us">
            About Us
          </h1>
        </div>
      </div>

      {/* About Section */}
      <section className="py-15 px-6 bg-bg-deep text-center min-h-[50vh] industrial-grid">

        <h3 className="text-sm md:text-base tracking-[3px] uppercase text-accent-primary mb-6 font-body">
          Precision Metal Fabrication & Laser Cutting Solutions
        </h3>

        <h2 className="text-4xl md:text-4xl font-bold text-text-primary mb-10 leading-tight font-display steel-heading" data-text="Engineering Excellence Since 2019">
          Engineering Excellence Since 2019
        </h2>

        <p className="text-text-secondary text-md md:text-md leading-9 max-w-4xl mx-auto font-body">
          Founded in 2019, SAPTRAJ INDUSTRIES LLP is an ISO 9001:2015 certified
          company specializing in precision laser cutting, CNC fabrication,
          sheet metal fabrication, and MIG welding solutions.
          We provide high-quality and customized metal fabrication services
          for industries including automotive, railways, telecommunications,
          power plants, agriculture, textile, and general engineering.
          With advanced technology, skilled professionals, and a strong
          commitment to quality, we ensure reliable products, competitive
          pricing, and timely project delivery. Our focus on innovation,
          continuous improvement, and customer satisfaction has helped us
          achieve trusted Grade "A" fabrication standards.
        </p>

      </section>

      {/* Vision & Mission Section */}
      <section className="relative py-20 md:py-24 px-6 bg-bg-dark border-y border-border-subtle industrial-grid">
        <div className="max-w-6xl mx-auto">

          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16">
            <h3 className="text-sm md:text-base tracking-[3px] uppercase text-accent-primary mb-6 font-body">
              Guiding Principles
            </h3>
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6 leading-tight font-display steel-heading" data-text="Vision & Mission">
              Vision &amp; Mission
            </h2>
          </div>

          {/* Vision */}
          <div className="card-industrial rounded-xl p-8 md:p-12 mb-6 md:mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
              <div className="w-14 h-14 md:w-16 md:h-16 btn-primary-gradient rounded-xl flex items-center justify-center flex-shrink-0 mx-auto sm:mx-0">
                <Target size={28} className="text-deep-black" />
              </div>
              <div className="text-center sm:text-left">
                <h3 className="text-sm md:text-base tracking-[3px] uppercase text-accent-primary mb-3 font-body">
                  Our Vision
                </h3>
                <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary leading-snug font-display">
                  To become a trusted supplier and manufacturer of fabricated components to OEMs.
                </p>
              </div>
            </div>
          </div>

          {/* Mission */}
          <div className="text-center mb-8">
            <h3 className="text-sm md:text-base tracking-[3px] uppercase text-accent-primary mb-3 font-body">
              Our Mission
            </h3>
            <p className="text-lg md:text-xl text-text-secondary font-body">
              To achieve our vision through:
            </p>
          </div>

          {/* Mission Objectives */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MISSION_POINTS.map((point, index) => (
              <div
                key={point.text}
                className="card-industrial rounded-xl p-6 md:p-8 h-full flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 btn-primary-gradient rounded-lg flex items-center justify-center">
                    <point.icon size={22} className="text-deep-black" />
                  </div>
                  <span className="font-display text-3xl md:text-4xl text-accent-primary/50 leading-none select-none" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-text-secondary text-sm md:text-base leading-relaxed font-body flex-1">
                  {point.text}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Video Section */}
      <section className="bg-bg-deep py-20 px-6">
        <div className="max-w-6xl mx-auto">

          <div className="relative overflow-hidden shadow-2xl rounded-lg border border-border-subtle box-glow-hover">

            <video
              className="w-full h-[300px] md:h-[600px] object-cover"
              controls
              muted
            >
              <source src={VIDEO} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

          </div>

        </div>
      </section>

    </div>
  );
};

export default About;