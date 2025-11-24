import { Code, Palette, Rocket, Users, Zap, Shield } from 'lucide-react';

const skills = [
  {
    icon: Code,
    title: 'Web Development',
    description: 'Building modern, responsive web applications with cutting-edge technologies',
    percentage: 95,
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Creating beautiful and intuitive user interfaces that users love',
    percentage: 90,
  },
  {
    icon: Rocket,
    title: 'Project Management',
    description: 'Leading teams and delivering projects on time and within budget',
    percentage: 88,
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Working effectively in teams to achieve common goals',
    percentage: 92,
  },
  {
    icon: Zap,
    title: 'Performance',
    description: 'Optimizing applications for speed and efficiency',
    percentage: 87,
  },
  {
    icon: Shield,
    title: 'Security',
    description: 'Implementing best practices to keep applications secure',
    percentage: 85,
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-purple-400 uppercase tracking-wider">What We Do</span>
          <h2 className="mt-4 mb-4 text-white">Our Skills</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We combine technical expertise with creative thinking to deliver exceptional results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="group bg-[#111111] p-6 rounded-lg border border-gray-800 hover:border-purple-500 transition-all duration-300 hover:transform hover:translate-y-[-8px]"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                    <Icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2 text-white">{skill.title}</h3>
                    <p className="text-gray-400">{skill.description}</p>
                  </div>
                </div>
                
                <div className="mt-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Proficiency</span>
                    <span className="text-purple-400">{skill.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-purple-600 to-blue-500 h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
