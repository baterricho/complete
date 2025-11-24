import { Hero } from './components/Hero';
import { Team } from './components/Team';
import { Portfolio } from './components/Portfolio';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Navigation } from './components/Navigation';

export default function App() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white">
      <Navigation />
      <Hero />
      <Team />
      <Portfolio />
      <Skills />
      <Contact />
    </div>
  );
}
