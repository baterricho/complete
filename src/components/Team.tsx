import { TeamMember } from './TeamMember';
import edbert from "figma:asset/f110c948c52aa3811204aa40853c479d757bd9e9.png";
import richo from "figma:asset/d6af96623769be6a3400d6e00304948724c30fe5.png";
import jonard from "figma:asset/6d7cca9c78eba6552191e794cdf9be6311bc755f.png";

const teamMembers = [
  {
    name: 'Edbert Isabelo',
    role: 'Frontend Developer & UI/UX Designer',
    image: edbert,
    description: 'Specialized in creating beautiful and responsive user interfaces with modern web technologies and design principles.',
    skills: ['React', 'JavaScript', 'Figma Design', 'UI/UX Design'],
  },
  {
    name: 'Richo Baterzal',
    role: 'Backend Developer & Prompt Engineer',
    image: richo,
    description: 'Expert in building robust backend systems, AI integration, and creating intuitive user experiences.',
    skills: ['Node.js', 'Python', 'Prompt Engineering', 'UI/UX Design'],
  },
  {
    name: 'Jonard Laurence Gaseno',
    role: 'UI/UX Designer & Frontend Developer',
    image: jonard,
    description: 'Passionate about crafting user-centered designs and implementing them with clean, efficient code.',
    skills: ['UI/UX Design', 'Figma Design', 'JavaScript', 'Prototyping'],
  },
];

export function Team() {
  return (
    <section id="team" className="py-20 px-4 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-purple-400 uppercase tracking-wider">Our Team</span>
          <h2 className="mt-4 mb-4 text-white">Meet the Experts</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Get to know the talented individuals who make our projects successful
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <TeamMember key={index} {...member} />
          ))}
        </div>
      </div>
    </section>
  );
}