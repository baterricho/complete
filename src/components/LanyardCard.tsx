interface LanyardCardProps {
  name: string;
  role: string;
  image: string;
}

export function LanyardCard({ name, role, image }: LanyardCardProps) {
  return (
    <div className="group perspective-1000">
      {/* Lanyard String */}
      <div className="flex justify-center mb-4">
        <div className="w-1 h-12 bg-gradient-to-b from-gray-600 to-gray-400 rounded-full"></div>
      </div>
      
      {/* ID Card */}
      <div className="relative bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] rounded-xl border-2 border-purple-500/50 p-6 shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 hover:transform hover:scale-105 hover:rotate-1">
        {/* University Header */}
        <div className="text-center mb-4 pb-4 border-b border-gray-700">
          <div className="text-purple-400 tracking-wider mb-1">PALAWAN STATE</div>
          <div className="text-white">UNIVERSITY</div>
          <div className="text-xs text-gray-500 mt-1">TEAM BOMBAHYAH</div>
        </div>

        {/* Photo */}
        <div className="relative w-32 h-32 mx-auto mb-4 rounded-lg overflow-hidden border-2 border-purple-500/30">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="text-center space-y-2">
          <h3 className="text-white">{name}</h3>
          <p className="text-purple-400">{role}</p>
          
          {/* ID Design Elements */}
          <div className="pt-4 mt-4 border-t border-gray-700">
            <div className="flex justify-center gap-2">
              <div className="w-8 h-1 bg-purple-500/50 rounded"></div>
              <div className="w-8 h-1 bg-blue-500/50 rounded"></div>
              <div className="w-8 h-1 bg-purple-500/50 rounded"></div>
            </div>
          </div>
        </div>

        {/* Holographic Effect Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none"></div>
      </div>
    </div>
  );
}
