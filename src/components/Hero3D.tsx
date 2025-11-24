import { ArrowDown } from 'lucide-react';
import { Suspense } from 'react';
import Lanyard from './Lanyard';

// IMPORTANT: Uncomment these imports when you have your .glb files ready
// Place your files in /assets/lanyards/ folder
/*
import edbertCard from '../assets/lanyards/edbert-card.glb';
import richoCard from '../assets/lanyards/richo-card.glb';
import jonardCard from '../assets/lanyards/jonard-card.glb';
import lanyardTexture from '../assets/lanyards/lanyard-texture.png';
*/

export function Hero3D() {
  const scrollToTeam = () => {
    const element = document.getElementById('team');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // PLACEHOLDER VALUES - Replace with actual imports when files are ready
  const edbertCard = '/assets/lanyards/edbert-card.glb';
  const richoCard = '/assets/lanyards/richo-card.glb';
  const jonardCard = '/assets/lanyards/jonard-card.glb';
  const lanyardTexture = '/assets/lanyards/lanyard-texture.png';

  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-b from-[#0a0a0a] via-[#111111] to-[#0a0a0a]">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Header Content */}
      <div className="relative z-10 text-center px-4 pt-20">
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
      </div>

      {/* 3D Lanyards Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 px-4 max-w-7xl mx-auto">
        {/* Edbert's Lanyard */}
        <div className="h-[400px] md:h-[500px]">
          <Suspense fallback={<div className="text-white text-center">Loading Edbert's card...</div>}>
            <Lanyard 
              position={[0, 0, 20]} 
              gravity={[0, -40, 0]} 
              cardGLB={edbertCard}
              lanyardTexture={lanyardTexture}
            />
          </Suspense>
          <div className="text-center mt-4">
            <p className="text-white">Edbert Isabelo</p>
            <p className="text-purple-400">Frontend Developer</p>
          </div>
        </div>

        {/* Richo's Lanyard */}
        <div className="h-[400px] md:h-[500px]">
          <Suspense fallback={<div className="text-white text-center">Loading Richo's card...</div>}>
            <Lanyard 
              position={[0, 0, 20]} 
              gravity={[0, -40, 0]} 
              cardGLB={richoCard}
              lanyardTexture={lanyardTexture}
            />
          </Suspense>
          <div className="text-center mt-4">
            <p className="text-white">Richo Baterzal</p>
            <p className="text-purple-400">Backend Developer</p>
          </div>
        </div>

        {/* Jonard's Lanyard */}
        <div className="h-[400px] md:h-[500px]">
          <Suspense fallback={<div className="text-white text-center">Loading Jonard's card...</div>}>
            <Lanyard 
              position={[0, 0, 20]} 
              gravity={[0, -40, 0]} 
              cardGLB={jonardCard}
              lanyardTexture={lanyardTexture}
            />
          </Suspense>
          <div className="text-center mt-4">
            <p className="text-white">Jonard Laurence Gaseno</p>
            <p className="text-purple-400">UI/UX Designer</p>
          </div>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="relative z-10 text-center px-4 mt-8 pb-20">
        <p className="mb-8 text-gray-400 max-w-2xl mx-auto">
          We are a team of passionate professionals dedicated to creating exceptional digital experiences.
        </p>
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
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400 hover:text-white transition-colors animate-bounce z-10"
      >
        <ArrowDown size={32} />
      </button>
    </section>
  );
}
