import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800',
    description: 'A modern e-commerce solution with advanced features',
  },
  {
    id: 2,
    title: 'Mobile Banking App',
    category: 'Mobile Design',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800',
    description: 'Intuitive banking app with enhanced security',
  },
  {
    id: 3,
    title: 'Brand Identity Design',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
    description: 'Complete brand identity and visual guidelines',
  },
  {
    id: 4,
    title: 'SaaS Dashboard',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
    description: 'Comprehensive analytics and reporting dashboard',
  },
  {
    id: 5,
    title: 'Social Media Campaign',
    category: 'Marketing',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800',
    description: 'Successful multi-platform social media strategy',
  },
  {
    id: 6,
    title: 'Corporate Website',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800',
    description: 'Professional corporate web presence',
  },
];

export function Portfolio() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Web Development', 'Mobile Design', 'Branding', 'Marketing'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <section id="portfolio" className="py-20 px-4 bg-gradient-to-b from-[#0a0a0a] to-[#111111]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-purple-400 uppercase tracking-wider">Our Work</span>
          <h2 className="mt-4 mb-4 text-white">Portfolio</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore our latest projects and see what we've accomplished
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-lg transition-all ${
                filter === category
                  ? 'bg-purple-600 text-white'
                  : 'bg-[#111111] text-gray-400 hover:bg-[#1a1a1a] hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-[#111111] rounded-lg overflow-hidden border border-gray-800 hover:border-purple-500 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="aspect-video overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-6 w-full">
                  <span className="text-purple-400 mb-2 block">{project.category}</span>
                  <h3 className="text-white mb-2">{project.title}</h3>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  <button className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors">
                    View Project <ExternalLink size={16} />
                  </button>
                </div>
              </div>

              <div className="p-6">
                <span className="text-purple-400">{project.category}</span>
                <h3 className="mt-2 text-white">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
