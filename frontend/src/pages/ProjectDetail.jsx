import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useParams, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import aboutBg from "../assets/aboutBg.jpeg";
import Card from '../components/UI/Card';
import { projectsAPI } from '../services/api';
import { resolveImageUrl } from '../utils/imageUrl';
import './ProjectDetail.css';

// ---- Rich-text rendering for plain-text descriptions -----------------------
// Admin uses a plain <textarea>; backend/MongoDB/API preserve the raw string
// (including \n / \r\n line breaks + blank lines). We must NOT destroy that
// structure. We normalize CRLF, escape HTML first (safe; no content removed),
// then rebuild paragraphs + lists + inline styles + headings, preserving the
// author's original formatting and spacing.
const HTML_ESCAPE_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHtml = (value) => value.replace(/[&<>"']/g, (ch) => HTML_ESCAPE_MAP[ch]);

// Inline formatting on an already-escaped string: **bold**, __bold__, *italic*, _italic_
const renderInline = (text) =>
  text
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/__([^_]+)__/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>')
    .replace(/(^|[^_])_([^_]+)_(?!_)/g, '$1<em>$2</em>');

const renderRichText = (input) => {
  if (input === null || input === undefined) return '';

  // Normalize line endings; preserve all internal blank lines; trim only outer.
  const normalized = String(input).replace(/\r\n?/g, '\n').trim();
  if (normalized === '') return '';

  const lines = normalized.split('\n');
  const html = [];
  let paragraph = [];
  let listType = null; // null | 'ul' | 'ol'

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    const body = renderInline(paragraph.join('\n')).replace(/\n/g, '<br>');
    html.push(`<p>${body}</p>`);
    paragraph = [];
  };

  const closeList = () => {
    if (listType) {
      html.push(`</${listType}>`);
      listType = null;
    }
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    // Blank line -> paragraph/list boundary (blank-line spacing preserved)
    if (trimmed === '') {
      flushParagraph();
      closeList();
      continue;
    }

    // Headings / subheadings: #, ##, ###, ####
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.*)$/);
    if (headingMatch) {
      flushParagraph();
      closeList();
      const level = headingMatch[1].length;
      html.push(`<h${level}>${renderInline(escapeHtml(headingMatch[2].trim()))}</h${level}>`);
      continue;
    }

    // Unordered list item: -, *, +
    const ulMatch = rawLine.match(/^\s*[-*+]\s+(.*)$/);
    if (ulMatch) {
      flushParagraph();
      if (listType !== 'ul') { closeList(); html.push('<ul>'); listType = 'ul'; }
      html.push(`<li>${renderInline(escapeHtml(ulMatch[1].trim()))}</li>`);
      continue;
    }

    // Ordered list item: 1. 2. ... or 1) 2)
    const olMatch = rawLine.match(/^\s*\d+[.)]\s+(.*)$/);
    if (olMatch) {
      flushParagraph();
      if (listType !== 'ol') { closeList(); html.push('<ol>'); listType = 'ol'; }
      html.push(`<li>${renderInline(escapeHtml(olMatch[1].trim()))}</li>`);
      continue;
    }

    // Normal text line (keep it; join within paragraph with <br>)
    closeList();
    paragraph.push(escapeHtml(rawLine));
  }

  flushParagraph();
  closeList();

  return html.join('');
};

const ProjectDetail = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const backTo = location.state?.from?.pathname || '/projects';

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch the single project by ID
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await projectsAPI.getById(projectId);

        const projectData = response?.data?.data || response?.data || null;
        setProject(projectData);
      } catch (err) {
        console.error('Error fetching project detail:', err);
        setError(err?.response?.data?.message || 'Failed to load project');
        setProject(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [projectId]);

  // SEO: set dynamic document metadata for the project detail page
  useEffect(() => {
    if (!project) return;

    const projectTitle = project.title || 'Project';
    const projectDescription = (project.description || '').toString().trim();
    const projectImage = project.image
      ? (resolveImageUrl(project.image) || null)
      : null;
    const pageUrl = `${window.location.origin}/projects/${project._id || project.id || projectId}`;

    document.title = `${projectTitle} | Saptraj Industries LLP`;

    const setMetaTag = (name, content) => {
      if (!content) return;
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setMetaTag('description', projectDescription.slice(0, 160));
    setMetaTag('og:title', projectTitle);
    setMetaTag('og:description', projectDescription.slice(0, 160));
    setMetaTag('og:image', projectImage || '');
    setMetaTag('og:url', pageUrl);
    setMetaTag('og:type', 'article');

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', pageUrl);
  }, [project, projectId]);

  if (loading) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-deep-black">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading project...</p>
        </div>
      </div>
    );
  }

  // Project not found
  if (!project) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-deep-black">
        <div className="text-center py-20">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4">
            Project Not Found
          </h1>
          <p className="text-gray-400 mb-8">
            The requested project does not exist.
          </p>
          <Link
            to="/projects"
            className="px-6 py-3 bg-accent-primary text-deep-black font-bold rounded hover:bg-yellow-400 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  // Render description preserving original formatting (paragraphs, line
  // breaks, lists, bold/italic, headings) without destroying structure.
  const renderedDescription = renderRichText(project.description);

  const metadataItems = (Array.isArray(project.metadata) ? project.metadata : [])
    .filter((item) => {
      if (!item) return false;
      if (item.type === 'text') {
        return Boolean((item.heading || '').toString().trim()) || Boolean((item.content || '').toString().trim());
      }
      if (item.type === 'image') {
        return Boolean((item.image || '').toString().trim()) || Boolean((item.caption || '').toString().trim());
      }
      if (item.type === 'link') {
        return Boolean((item.url || '').toString().trim()) || Boolean((item.label || '').toString().trim());
      }
      return false;
    });

  const imageUrl = project.image
    ? (resolveImageUrl(project.image) || null)
    : null;

  return (
    <div className="w-full overflow-x-clip">
      {/* HERO / HEADER */}
      <div
        className="relative py-20 sm:py-28 md:py-40 border-b border-border-subtle bg-cover bg-center"
        style={{ backgroundImage: `url(${aboutBg})` }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative container mx-auto px-4 sm:px-6 md:px-12 z-10">
          <Link
            to={backTo}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-primary hover:text-accent-primary/80 transition-colors mb-6"
          >
            <ArrowLeft size={14} /> Back to Projects
          </Link>
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4 break-words">
            {project.title}
          </h1>
          <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider text-accent-primary">
            <span className="px-3 py-1 border border-accent-primary/30 rounded-full bg-accent-primary/10">
              {project.category}
            </span>
            {project.status && (
              <span className={`px-3 py-1 rounded-full border ${
                project.status === 'Active'
                  ? 'bg-green-900/40 text-green-300 border-green-700'
                  : 'bg-gray-700 text-gray-300 border-gray-600'
              }`}>
                {project.status}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* PROJECT CONTENT */}
      <section className="py-20 md:py-24 bg-deep-black">
        <div className="w-full px-4 sm:px-6 md:px-12">
          {/* PRIMARY TWO-COLUMN SECTION: MAIN IMAGE (LEFT) + DESCRIPTION (RIGHT) */}
          <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-start">
            {/* Image Column */}
            <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
              <div className="aspect-video bg-[#111] border border-[#222] overflow-hidden rounded-lg relative">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-600 font-mono text-xs uppercase">
                    [PROJECT IMAGE]
                  </div>
                )}
              </div>
              {project.images && project.images.length > 1 && (
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {project.images.slice(1).map((img, idx) => (
                    <img
                      key={idx}
                      src={resolveImageUrl(img)}
                      alt={`${project.title} image ${idx + 2}`}
                      className="w-full h-24 object-cover border border-[#222] rounded hover:border-accent-primary/50 transition-colors cursor-pointer"
                      onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Content Column */}
            <div className="min-w-0 flex flex-col">
              <div>
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4">
                  Description
                </h2>
                <div
                  className="project-rich-text prose prose-invert text-gray-300 leading-relaxed break-words max-w-none"
                  dangerouslySetInnerHTML={{ __html: renderedDescription }}
                />
              </div>
            </div>
          </div>

          {/* OPTIONAL METADATA SECTIONS: RESPONSIVE GRID SPANNING FULL WIDTH */}
          {metadataItems.length > 0 && (
            <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-start">
              {metadataItems.map((item, index) => {
                if (item.type === 'text') {
                  const textParagraphs = (item.content || '')
                    .split('\n')
                    .filter(p => p.trim().length > 0);

                  return (
                    <div key={`metadata-text-${index}`} className="min-w-0">
                      {item.heading && (
                        <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4 break-words">
                          {item.heading}
                        </h2>
                      )}
                      {textParagraphs.length > 0 && (
                        <div
                          className="prose prose-invert text-gray-300 leading-relaxed whitespace-pre-line break-words max-w-none"
                          dangerouslySetInnerHTML={{
                            __html: textParagraphs.map(p => `<p>${p}</p>`).join('')
                          }}
                        />
                      )}
                    </div>
                  );
                }

                if (item.type === 'image') {
                  return (
                    <div key={`metadata-image-${index}`} className="min-w-0">
                      {item.image && (
                        <div className="aspect-video bg-[#111] border border-[#222] overflow-hidden rounded-lg relative">
                          <img
                            src={resolveImageUrl(item.image)}
                            alt={item.caption || project.title}
                            className="w-full h-full object-cover"
                            onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }}
                          />
                        </div>
                      )}
                      {item.caption && (
                        <p className="text-gray-400 text-sm mt-3 break-words">{item.caption}</p>
                      )}
                    </div>
                  );
                }

                if (item.type === 'link') {
                  return (
                    <div key={`metadata-link-${index}`} className="min-w-0">
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 max-w-full px-6 py-3 bg-accent-primary text-deep-black font-bold rounded hover:bg-yellow-400 transition-colors break-words"
                        >
                          <span className="break-words">{item.label || item.url}</span>
                          <ExternalLink size={14} className="shrink-0" />
                        </a>
                      )}
                      {item.description && (
                        <p className="text-gray-400 text-sm mt-3 break-words">{item.description}</p>
                      )}
                    </div>
                  );
                }

                return null;
              })}
            </div>
          )}

          {/* FEATURED + BACK LINK */}
          <div className="mt-12 md:mt-16">
            {project.featured && (
              <div className="mb-8 p-4 bg-accent-primary/10 border border-accent-primary/30 rounded-lg">
                <div className="flex items-center gap-2 text-accent-primary text-sm font-semibold mb-2">
                  <span className="text-industrial-yellow">★</span>
                  Featured Project
                </div>
              </div>
            )}

            <div className="pt-8 border-t border-[#222]">
              <Link
                to={backTo}
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent-primary text-deep-black font-bold rounded hover:bg-yellow-400 transition-colors"
              >
                <ArrowLeft size={14} /> Back to Projects
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
