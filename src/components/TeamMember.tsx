import { Github, Linkedin, Mail } from 'lucide-react';

interface TeamMemberProps {
  name: string;
  role: string;
  image: string;
  description: string;
  skills: string[];
}

export function TeamMember({ name, role, image, description, skills }: TeamMemberProps) {
  return (
    <div className="group relative bg-[#111111] rounded-lg overflow-hidden border border-gray-800 hover:border-purple-500 transition-all duration-300 hover:transform hover:scale-105">
      <div className="aspect-square overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      
      <div className="p-6">
        <h3 className="mb-2 text-white">{name}</h3>
        <p className="text-purple-400 mb-4">{role}</p>
        <p className="text-gray-400 mb-4">{description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-purple-500/10 text-purple-300 rounded-full border border-purple-500/20"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="flex gap-3">
          <a
            href="#"
            className="text-gray-400 hover:text-purple-400 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="#"
            className="text-gray-400 hover:text-purple-400 transition-colors"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href="#"
            className="text-gray-400 hover:text-purple-400 transition-colors"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>
    </div>
  );
}