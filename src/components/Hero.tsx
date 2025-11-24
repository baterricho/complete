import { ArrowDown } from 'lucide-react';
import { Suspense } from 'react';
import SimpleLanyard from './SimpleLanyard';
import edbert from "figma:asset/f110c948c52aa3811204aa40853c479d757bd9e9.png";
import richo from "figma:asset/d6af96623769be6a3400d6e00304948724c30fe5.png";
import jonard from "figma:asset/6d7cca9c78eba6552191e794cdf9be6311bc755f.png";

const teamMembers = [
  {
    name: 'Edbert Isabelo',
    role: 'Frontend Developer',
    image: edbert,
  },
  {
    name: 'Richo Baterzal',
    role: 'Backend Developer',
    image: richo,
  },
  {
    name: 'Jonard Laurence Gaseno',
    role: 'UI/UX Designer',
    image: jonard,
  },
];

export function Hero() {
  const scrollToTeam = () => {
    const element = document.getElementById('team');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-b from-[#0a0a0a] via-[#111111] to-[#0a0a0a] py-20">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 text-center px-4 w-full max-w-7xl mx-auto">
        <div className="mb-6">
          <span className="text-purple-400 uppercase tracking-wider">Welcome to Team</span>
        </div>
        <h1 className="mb-4 text-white">
          <span className="block mb-2 bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
            BOMBAHYAH
          </span>
        </h1>
        <p className="mb-4 text-gray-400">
          PALAWAN STATE UNIVERSITY
        </p>
        <p className="mb-8 text-gray-400 max-w-2xl mx-auto">
          Drag and interact with our team member ID cards!
        </p>

        {/* 3D Lanyard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="h-[500px]">
              <Suspense fallback={
                <div className="h-full flex items-center justify-center">
                  <div className="text-purple-400">Loading {member.name}...</div>
                </div>
              }>
                <SimpleLanyard
                  position={[0, 0, 20]}
                  gravity={[0, -40, 0]}
                  memberName={member.name}
                  memberRole={member.role}
                  memberImage={member.image}
                  teamName="BOMBAHYAH"
                  university="PALAWAN STATE UNIVERSITY"
                />
              </Suspense>
            </div>
          ))}
        </div>

        <div className="flex gap-4 justify-center flex-wrap">
          <button
            onClick={scrollToTeam}
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg transition-colors"
          >
            View Team
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-transparent border border-gray-600 hover:border-purple-400 text-white px-8 py-3 rounded-lg transition-colors"
          >
            Get in Touch
          </button>
        </div>
      </div>

      <button
        onClick={scrollToTeam}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400 hover:text-white transition-colors animate-bounce"
      >
        <ArrowDown size={32} />
      </button>
    </section>
  );
}