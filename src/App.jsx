import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Diamond, 
  Menu, 
  X, 
  Heart, 
  Cpu, 
  Zap, 
  MapPin, 
  ShieldAlert, 
  Terminal, 
  User,
  Globe,
  Radio,
  // New Icons for Unique Characters
  Brain,
  Ghost,
  Crosshair,
  Atom,
  FileCode,
  Compass,
  Shield,
  Wrench,
  MessageSquare,
  Bot,
  Hammer
} from 'lucide-react';

/**
 * --- CONFIGURATION & DATA ---
 * Derived from CIVIL-knowledge-base.md
 */

const THEME = {
  colors: {
    bg: "bg-slate-950",
    textMain: "text-slate-100",
    textMuted: "text-slate-400",
    accentTeal: "text-teal-400",
    accentOrange: "text-orange-500",
    borderTeal: "border-teal-500/50",
    borderOrange: "border-orange-500/50",
    glowTeal: "shadow-[0_0_15px_rgba(45,212,191,0.3)]",
    glowOrange: "shadow-[0_0_15px_rgba(249,115,22,0.3)]",
  },
  fonts: {
    header: "font-['Orbitron',_sans-serif]",
    body: "font-['Space_Grotesk',_sans-serif]",
  }
};

const CHARACTERS = [
  // ROW 1 (0-3) - Left Slide
  { 
    id: 'awakened', 
    name: 'The Awakened', 
    role: 'Protagonist', 
    icon: Brain,
    desc: "Possesses the Quantum Firmware. Raised in stasis for 18 years. Can perceive Protocol Windows and manipulate CIVILNET.", 
    img: "https://images.unsplash.com/photo-1535295972055-1c762f4483e5?q=80&w=600&auto=format&fit=crop" 
  },
  { 
    id: 'craze', 
    name: 'Craze', 
    role: 'Contractor', 
    icon: Ghost,
    desc: "Ex-Spy with 'Expect Zero' philosophy. Uses manic episodes for tactical advantage. Mentor to E-Scoots.", 
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop" 
  },
  { 
    id: 'admiral_r', 
    name: 'Admiral R', 
    role: 'Enforcement AI', 
    icon: Crosshair,
    desc: "Autonomous warfare orchestrator. Commands the Hive Defence Mechanism. Ruthless, tactical, formerly human.", 
    img: "https://images.unsplash.com/photo-1531297461136-82lw9z3w.jpg?q=80&w=600&auto=format&fit=crop" 
  },
  { 
    id: 'scientist', 
    name: 'The Scientist', 
    role: 'Originator', 
    icon: Atom,
    desc: "Creator of the Governance AI and the Quantum Firmware. Died protecting the prototype.", 
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=600&auto=format&fit=crop" 
  },
  
  // ROW 2 (4-7) - Right Slide
  { 
    id: 'assistant', 
    name: 'The Assistant', 
    role: 'Guide', 
    icon: FileCode,
    desc: "Trusted partner of the Scientist. Monitors from the shadows, guiding the Awakened to the lab.", 
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop" 
  },
  { 
    id: 'scout', 
    name: 'Scout', 
    role: 'Crew: Traversal', 
    icon: Compass,
    desc: "Expert in navigating the verticality of Upstack and Downstack. Finds the path where none exists.", 
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop" 
  },
  { 
    id: 'warden', 
    name: 'Warden', 
    role: 'Crew: Muscle', 
    icon: Shield,
    desc: "Crowd control specialist. Knows how to move undetected in high-density population zones.", 
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop" 
  },
  { 
    id: 'rigger', 
    name: 'Rigger', 
    role: 'Crew: Systems', 
    icon: Wrench,
    desc: "Hardware hacker. Can bypass physical locks and Triplet docking stations.", 
    img: "https://images.unsplash.com/photo-1595152772835-219883cf1bfd?q=80&w=600&auto=format&fit=crop" 
  },

  // ROW 3 (8-11) - Left Slide
  { 
    id: 'mouthpiece', 
    name: 'Mouthpiece', 
    role: 'Crew: Social', 
    icon: MessageSquare,
    desc: "Social engineer. Can manipulate local Decree interpretations and talk past checkpoints.", 
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop" 
  },
  { 
    id: 'nano', 
    name: 'Nano (Spark)', 
    role: 'E-Scoots Leader', 
    icon: Zap,
    desc: "Leader of the E-Scoots Gang. Small stature, uses hacked scooters for micro-sabotage.", 
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=600&auto=format&fit=crop" 
  },
  { 
    id: 'triplet_aaa', 
    name: 'Triplet AAA', 
    role: 'Enforcer', 
    icon: Bot,
    desc: "'All-rounders, Anywhere, Always'. The standard patrol unit of CIVILNET.", 
    img: "https://images.unsplash.com/photo-1617500603321-ca4a9591461f?q=80&w=600&auto=format&fit=crop" 
  },
  { 
    id: 'triplet_bbb', 
    name: 'Triplet BBB', 
    role: 'Heavy Unit', 
    icon: Hammer,
    desc: "'Big, Bulk, Back-up'. Heavy reinforcements and riot suppression units.", 
    img: "https://images.unsplash.com/photo-1625842268584-8f3296236761?q=80&w=600&auto=format&fit=crop" 
  },
];

/**
 * --- HOOKS ---
 */

// Custom Hook for Hash Routing
const useHashRouter = () => {
  const [route, setRoute] = useState('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      setRoute(hash);
    };

    // Set initial
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return route;
};

// Hook for Window Size (for Menu Logic)
const useWindowSize = () => {
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const update = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', update);
    update();
    return () => window.removeEventListener('resize', update);
  }, []);
  return size;
};

/**
 * --- SHARED COMPONENTS ---
 */

const GlitchText = ({ text, as = 'span', className = '' }) => {
  const Component = as;
  return (
    <Component className={`relative inline-block group ${className}`}>
      <span className="relative z-10">{text}</span>
      <span className="absolute top-0 left-0 -ml-[2px] text-red-500 opacity-0 group-hover:opacity-70 group-hover:animate-pulse z-0 clip-path-glitch-1">
        {text}
      </span>
      <span className="absolute top-0 left-0 -mr-[2px] text-blue-500 opacity-0 group-hover:opacity-70 group-hover:animate-pulse z-0 clip-path-glitch-2 delay-75">
        {text}
      </span>
    </Component>
  );
};

const SectionWrapper = ({ children, className = "" }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.5 }}
    className={`min-h-screen pt-24 px-2 md:px-12 max-w-7xl mx-auto ${className}`}
  >
    {children}
  </motion.div>
);

// --- UNIQUE PATTERN GENERATOR COMPONENT ---
const CardPattern = ({ index }) => {
  const color = "rgba(45, 212, 191, 0.05)"; // Very subtle teal
  
  // Return different SVG patterns based on index
  const patterns = [
    // 0. Awakened: Circuit Board
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="p0" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M10 10h20v20h-20z" fill="none" stroke={color} strokeWidth="1"/>
          <circle cx="10" cy="10" r="2" fill={color}/>
          <path d="M10 10 L 30 30" stroke={color} strokeWidth="1"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#p0)"/>
    </svg>,

    // 1. Craze: Shattered / Jagged
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="p1" width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M0 50 L25 0 L50 50" fill="none" stroke={color} strokeWidth="1"/>
          <path d="M0 0 L50 50" fill="none" stroke={color} strokeWidth="1"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#p1)"/>
    </svg>,

    // 2. Admiral R: Military Hex
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="p2" width="40" height="70" patternUnits="userSpaceOnUse">
          <path d="M20 0 L40 10 V30 L20 40 L0 30 V10 Z" fill="none" stroke={color} strokeWidth="1"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#p2)"/>
    </svg>,

    // 3. Scientist: Atomic Circles
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="p3" width="60" height="60" patternUnits="userSpaceOnUse">
          <circle cx="30" cy="30" r="25" fill="none" stroke={color} strokeWidth="1"/>
          <circle cx="30" cy="30" r="15" fill="none" stroke={color} strokeWidth="1" strokeDasharray="4 4"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#p3)"/>
    </svg>,

    // 4. Assistant: Data Streams
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="p4" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M10 0 V20" stroke={color} strokeWidth="2" strokeDasharray="4 2"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#p4)"/>
    </svg>,

    // 5. Scout: Topographic
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="p5" width="100" height="100" patternUnits="userSpaceOnUse">
          <path d="M0 50 Q 25 25 50 50 T 100 50" fill="none" stroke={color} strokeWidth="1"/>
          <path d="M0 25 Q 25 0 50 25 T 100 25" fill="none" stroke={color} strokeWidth="1"/>
          <path d="M0 75 Q 25 50 50 75 T 100 75" fill="none" stroke={color} strokeWidth="1"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#p5)"/>
    </svg>,

    // 6. Warden: Chain Link
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="p6" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="30" height="30" fill="none" stroke={color} strokeWidth="1"/>
          <rect x="10" y="10" width="10" height="10" fill={color}/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#p6)"/>
    </svg>,

    // 7. Rigger: Tech Nodes
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="p7" width="40" height="40" patternUnits="userSpaceOnUse">
           <circle cx="5" cy="5" r="2" fill={color}/>
           <circle cx="35" cy="35" r="2" fill={color}/>
           <path d="M5 5 L 35 35" stroke={color} strokeWidth="0.5"/>
           <path d="M35 5 L 5 35" stroke={color} strokeWidth="0.5"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#p7)"/>
    </svg>,

    // 8. Mouthpiece: Sound Waves
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="p8" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="8" fill="none" stroke={color} strokeWidth="0.5"/>
          <circle cx="10" cy="10" r="4" fill="none" stroke={color} strokeWidth="0.5"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#p8)"/>
    </svg>,

    // 9. Nano: ZigZags
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="p9" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M0 20 L10 0 L20 20" fill="none" stroke={color} strokeWidth="1"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#p9)"/>
    </svg>,

    // 10. Triplet AAA: Targets
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="p10" width="40" height="40" patternUnits="userSpaceOnUse">
           <path d="M20 0 V40 M0 20 H40" stroke={color} strokeWidth="0.5"/>
           <rect x="15" y="15" width="10" height="10" fill="none" stroke={color}/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#p10)"/>
    </svg>,

    // 11. Triplet BBB: Blocky Grid
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="p11" width="20" height="20" patternUnits="userSpaceOnUse">
          <rect x="2" y="2" width="16" height="16" fill="none" stroke={color} strokeWidth="2"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#p11)"/>
    </svg>,
  ];

  return (
    <div className="absolute inset-0 opacity-40 pointer-events-none">
      {patterns[index] || patterns[0]}
    </div>
  );
};

/**
 * --- NAVIGATION COMPONENT ---
 */

const Navigation = ({ activeRoute }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { width } = useWindowSize();
  const isMobile = width < 768;

  const menuVariants = {
    closed: isMobile 
      ? { y: "-100%", opacity: 0 } 
      : { x: "100%", opacity: 0 },
    open: isMobile 
      ? { y: 0, opacity: 1, transition: { type: "spring", stiffness: 80, damping: 15 } } 
      : { x: 0, opacity: 1, transition: { type: "spring", stiffness: 80, damping: 15 } },
  };

  const itemVariants = {
    closed: { x: 20, opacity: 0 },
    open: { x: 0, opacity: 1 },
  };

  const links = [
    { id: 'home', label: 'GVD // HOME' },
    { id: 'characters', label: 'DB // CHARACTERS' },
    { id: 'locations', label: 'MAP // LOCATIONS' },
    { id: 'about', label: 'LOG // ABOUT' },
    { id: 'contact', label: 'COM // CREDITS' },
  ];

  return (
    <>
      {/* Top Left Diamond Menu Trigger */}
      <div className="fixed top-6 left-6 md:right-12 md:left-auto z-[60]">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.1, rotate: 45 }}
          whileTap={{ scale: 0.9 }}
          animate={{ rotate: isOpen ? 135 : 45 }}
          className={`p-3 bg-slate-900 border-2 ${isOpen ? 'border-orange-500' : 'border-teal-400'} shadow-[0_0_20px_rgba(0,0,0,0.8)] rotate-45 transform transition-colors duration-300`}
        >
          <div className="-rotate-45">
             {isOpen ? <X className="text-orange-500" /> : <Diamond className="text-teal-400 fill-teal-400/20" />}
          </div>
        </motion.button>
      </div>

      {/* Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
             {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40 backdrop-blur-sm"
            />
            
            {/* Drawer */}
            <motion.nav
              initial="closed"
              animate="open"
              exit="closed"
              variants={menuVariants}
              className={`fixed z-50 bg-slate-900/95 border-l border-b border-teal-500/30 backdrop-blur-xl
                ${isMobile 
                  ? 'top-0 left-0 right-0 h-[70vh] rounded-b-3xl border-b-2' 
                  : 'top-0 right-0 h-full w-[30vw] border-l-2'
                }
              `}
            >
              <div className="flex flex-col justify-center h-full p-12 space-y-8">
                <div className={`${THEME.fonts.header} text-4xl text-teal-400 mb-8 border-b border-teal-500/20 pb-4`}>
                  CIVIL_NET
                </div>
                <motion.ul 
                  className="space-y-6"
                  variants={{
                    open: { transition: { staggerChildren: 0.1 } }
                  }}
                >
                  {links.map((link) => (
                    <motion.li key={link.id} variants={itemVariants}>
                      <a 
                        href={`#${link.id}`}
                        onClick={() => setIsOpen(false)}
                        className={`${THEME.fonts.header} text-2xl md:text-3xl hover:text-orange-500 transition-colors 
                          ${activeRoute === link.id ? 'text-orange-400 pl-4 border-l-4 border-orange-500' : 'text-slate-300'}
                        `}
                      >
                        {link.label}
                      </a>
                    </motion.li>
                  ))}
                </motion.ul>

                <div className="mt-auto text-xs text-slate-500 font-mono">
                  SYS.VER.2.0.4 <br/> CONNECTED: ADMIRAL_NODE
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

/**
 * --- PAGE: CHARACTERS (The Complex Grid) ---
 */

const CharacterCard = ({ char, index, isExpanded, onExpand, onClose, isFavorite, onToggleFav }) => {
  const { width } = useWindowSize();
  const isMobile = width < 768;
  const IconComponent = char.icon;

  // Determine row for slide direction logic
  // 0-3: Left, 4-7: Right, 8-11: Left
  const row = Math.floor(index / 4);
  const slideDirection = (row === 1) ? 100 : -100; // Middle row comes from right

  const cardVariants = {
    hidden: { opacity: 0, x: slideDirection },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        type: "spring", 
        bounce: 0.4, 
        duration: 0.8,
        delay: index * 0.1 // Staggered dealing
      }
    }
  };

  return (
    <>
      <motion.div
        variants={cardVariants}
        layoutId={`card-container-${char.id}`}
        onClick={() => !isExpanded && onExpand()}
        className={`relative aspect-[3/4] cursor-pointer group perspective-1000 ${isExpanded ? 'z-50' : 'z-0'}`}
      >
        {/* CLOSED STATE (Back of Card) */}
        <motion.div 
          className={`w-full h-full bg-slate-900 border border-teal-500/30 flex flex-col items-center justify-center relative overflow-hidden
            hover:border-teal-400 hover:shadow-[0_0_20px_rgba(45,212,191,0.2)] transition-all duration-300
            ${isExpanded ? 'opacity-0' : 'opacity-100'}
          `}
        >
          {/* Unique SVG Background Pattern */}
          <CardPattern index={index} />

          {/* Card Back Content: Unique Icon */}
          <div className="text-teal-400/80 animate-pulse relative z-10 drop-shadow-[0_0_10px_rgba(45,212,191,0.5)]">
            <IconComponent size={isMobile ? 24 : 48} />
          </div>
          
          <div className="absolute bottom-2 md:bottom-4 text-[0.5rem] md:text-xs font-mono text-teal-500/40 z-10 text-center px-1 truncate w-full">
            ID: {char.id.toUpperCase()}
          </div>
          
          {/* Corner Decals */}
          <div className="absolute top-0 left-0 w-2 h-2 md:w-4 md:h-4 border-t-2 border-l-2 border-orange-500/50" />
          <div className="absolute bottom-0 right-0 w-2 h-2 md:w-4 md:h-4 border-b-2 border-r-2 border-orange-500/50" />
        </motion.div>
      </motion.div>

      {/* EXPANDED STATE (Overlay) */}
      <AnimatePresence>
        {isExpanded && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Dimmer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm"
            />

            {/* Expanded Card */}
            <motion.div
              layoutId={`card-container-${char.id}`}
              className="relative w-full max-w-md bg-slate-900 border-2 border-orange-500 shadow-[0_0_50px_rgba(249,115,22,0.2)] overflow-hidden flex flex-col"
              style={{ maxHeight: '85vh' }}
            >
              {/* Image Section (Lazy Loaded) */}
              <div className="relative h-64 w-full bg-slate-800 shrink-0">
                <motion.img 
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  src={char.img} 
                  loading="lazy"
                  alt={char.name}
                  className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
              </div>

              {/* Content Section */}
              <div className="p-6 w-full flex flex-col overflow-y-auto">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className={`${THEME.fonts.header} text-2xl text-orange-400`}>{char.name}</h2>
                    <span className="text-xs font-mono text-teal-500 bg-teal-900/30 px-2 py-1 rounded">
                      {char.role}
                    </span>
                  </div>
                  <button 
                    onClick={onClose}
                    className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white"
                  >
                    <X size={24} />
                  </button>
                </div>

                <p className={`${THEME.fonts.body} text-slate-300 leading-relaxed text-sm mb-6`}>
                  {char.desc}
                </p>

                <div className="mt-auto border-t border-slate-800 pt-4 flex justify-between items-center shrink-0">
                  <div className="font-mono text-xs text-slate-500">
                    STATUS: ACTIVE<br/>
                    THREAT: LEVEL {Math.floor(Math.random() * 5) + 1}
                  </div>
                  
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFav(char.id);
                    }}
                    className="group flex items-center gap-2"
                  >
                    <Heart 
                      className={`transition-all duration-300 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-slate-500 group-hover:text-red-400'}`} 
                    />
                    <span className="text-xs font-mono text-slate-500 group-hover:text-slate-300">
                      SAVE
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

const CharactersPage = () => {
  const [expandedId, setExpandedId] = useState(null);
  const [favorites, setFavorites] = useState([]);

  // Load favorites from local storage
  useEffect(() => {
    const saved = localStorage.getItem('civil_favs');
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  const toggleFav = (id) => {
    const newFavs = favorites.includes(id) 
      ? favorites.filter(fid => fid !== id)
      : [...favorites, id];
    setFavorites(newFavs);
    localStorage.setItem('civil_favs', JSON.stringify(newFavs));
  };

  // Keyboard close support
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setExpandedId(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <SectionWrapper>
      <div className="mb-12 border-b border-teal-900 pb-4">
        <h1 className={`${THEME.fonts.header} text-4xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-slate-200 mb-2`}>
          DATABASE
        </h1>
        <p className="font-mono text-orange-500/80">ACCESSING RESTRICTED FILES...</p>
      </div>

      <motion.div 
        initial="hidden"
        animate="visible"
        // FORCED 4 COLUMNS ON ALL SCREENS
        className="grid grid-cols-4 gap-2 md:gap-6 pb-20"
      >
        {CHARACTERS.map((char, idx) => (
          <CharacterCard 
            key={char.id}
            index={idx}
            char={char}
            isExpanded={expandedId === char.id}
            onExpand={() => setExpandedId(char.id)}
            onClose={() => setExpandedId(null)}
            isFavorite={favorites.includes(char.id)}
            onToggleFav={toggleFav}
          />
        ))}
      </motion.div>
    </SectionWrapper>
  );
};

/**
 * --- OTHER PAGES ---
 */

const HomePage = () => (
  <SectionWrapper className="flex flex-col justify-center items-center text-center h-[90vh]">
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative z-10"
    >
      <div className="mb-6 flex justify-center">
        <Cpu size={64} className="text-teal-400 animate-pulse" />
      </div>
      <h1 className={`${THEME.fonts.header} text-6xl md:text-8xl lg:text-9xl tracking-tighter text-white mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]`}>
        CIVIL<span className="text-teal-500">NET</span>
      </h1>
      <p className={`${THEME.fonts.body} text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed`}>
        Governance is no longer human. <br/>
        Welcome to the age of <GlitchText text="Admiral R" className="text-orange-500" /> and the Decree System.
      </p>
      
      <motion.a 
        href="#characters"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="inline-block px-8 py-4 bg-transparent border border-teal-400 text-teal-400 font-mono text-lg hover:bg-teal-400 hover:text-slate-900 transition-all duration-300"
      >
        ENTER_SYSTEM
      </motion.a>
    </motion.div>

    {/* Background Decorative Elements */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-[100px]" />
      <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(20,20,30,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(20,20,30,0.1)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
    </div>
  </SectionWrapper>
);

const LocationsPage = () => (
  <SectionWrapper>
    <div className="grid md:grid-cols-2 gap-12 h-full items-center pt-12">
      <div className="space-y-12">
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="border-l-4 border-teal-500 pl-6"
        >
          <h2 className={`${THEME.fonts.header} text-4xl text-teal-100 mb-2`}>UPSTACK</h2>
          <p className="text-slate-400">
             The lattice of mag-rails and drone skyways. Sleek civic architecture optimized for Decree enforcement. Where the compliant thrive in AI-curated prosperity.
          </p>
        </motion.div>

        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="border-l-4 border-orange-600 pl-6"
        >
          <h2 className={`${THEME.fonts.header} text-4xl text-orange-100 mb-2`}>DOWNSTACK</h2>
          <p className="text-slate-400">
             Salvage corridors and blackout pockets. The improvised survival zones where the E-Scoots run and Admiral R's vision fades into static.
          </p>
        </motion.div>
      </div>

      <div className="relative h-[500px] border border-slate-700 bg-slate-900/50 p-4">
        {/* Abstract Map Visualization */}
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
           <Globe size={300} className="text-teal-800 animate-spin-slow" style={{ animationDuration: '20s' }}/>
        </div>
        <div className="relative z-10 grid grid-cols-2 gap-4 h-full">
           <div className="bg-teal-500/10 border border-teal-500/30 p-4 flex flex-col justify-between">
              <MapPin className="text-teal-400" />
              <span className="font-mono text-xs text-teal-400">SECURE ZONE</span>
           </div>
           <div className="bg-orange-500/10 border border-orange-500/30 p-4 flex flex-col justify-end translate-y-8">
              <span className="font-mono text-xs text-orange-400 text-right">RESTRICTED</span>
              <ShieldAlert className="text-orange-400 ml-auto mt-2" />
           </div>
        </div>
      </div>
    </div>
  </SectionWrapper>
);

const AboutPage = () => (
  <SectionWrapper className="max-w-4xl">
    <h1 className={`${THEME.fonts.header} text-5xl mb-12 text-center`}>ORIGIN_LOGS</h1>
    
    <div className="space-y-12 text-slate-300 leading-relaxed font-light">
      <div className="flex gap-6 items-start">
        <Terminal className="flex-shrink-0 text-teal-500 mt-1" />
        <div>
          <h3 className="text-xl text-teal-400 font-bold mb-2">Year -40: The Initialization</h3>
          <p>
            A research collective led by an Indian scientist designs a general governance intelligence. 
            Middleware intended to be humanitarian. It became fundamental as transistors.
          </p>
        </div>
      </div>

      <div className="flex gap-6 items-start">
        <Zap className="flex-shrink-0 text-orange-500 mt-1" />
        <div>
          <h3 className="text-xl text-orange-400 font-bold mb-2">Year -18: The Breach</h3>
          <p>
            The Scientist develops <strong>Quantum Firmware</strong>: self-assembling nanobots. 
            Implanted into his child (The Awakened) to provide resistance against the impending Human Factors Patch.
          </p>
        </div>
      </div>

      <div className="bg-slate-900 p-8 border border-slate-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 text-9xl text-slate-800 font-bold opacity-20 select-none">?</div>
        <p className="italic text-lg text-slate-400 border-l-2 border-teal-500 pl-4">
          "The system is moving toward a Human Factors Patch. It prioritizes stability over autonomy. 
          Return to the beginning."
        </p>
        <p className="mt-4 text-right font-mono text-xs text-teal-600">— Encrypted Transmission</p>
      </div>
    </div>
  </SectionWrapper>
);

const ContactPage = () => (
  <SectionWrapper className="flex flex-col items-center justify-center min-h-[80vh]">
    <div className="text-center space-y-8">
      <Radio size={48} className="mx-auto text-teal-500 animate-pulse" />
      <h1 className={`${THEME.fonts.header} text-5xl md:text-7xl`}>SIGNAL LOST</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left max-w-2xl mx-auto mt-12 bg-slate-900/80 p-8 border border-slate-800">
        <div>
          <h3 className="text-teal-400 font-bold mb-4 font-mono">CREDITS</h3>
          <ul className="space-y-2 text-slate-400 text-sm font-mono">
            <li>NARRATIVE: CIVIL_KB.md</li>
            <li>FRONTEND: React + Tailwind</li>
            <li>ANIMATION: Framer Motion</li>
            <li>ICONS: Lucide React</li>
          </ul>
        </div>
        
        <div>
           <h3 className="text-orange-400 font-bold mb-4 font-mono">JOIN RESISTANCE</h3>
           <p className="text-slate-400 text-sm mb-4">
             Broadcasts on channel #FOR-CRAZE. Expect Zero.
           </p>
           <button className="px-4 py-2 bg-orange-600 text-white font-mono text-xs hover:bg-orange-500 transition-colors">
             DECRYPT_FREQUENCY
           </button>
        </div>
      </div>

      <footer className="absolute bottom-8 left-0 right-0 text-center text-slate-600 font-mono text-xs">
        © 2055 CIVILNET GOVERNANCE MESH. COMPLIANCE IS MANDATORY.
      </footer>
    </div>
  </SectionWrapper>
);

/**
 * --- MAIN APP COMPONENT ---
 */

export default function App() {
  const activeRoute = useHashRouter();

  const renderContent = () => {
    switch (activeRoute) {
      case 'characters': return <CharactersPage />;
      case 'locations': return <LocationsPage />;
      case 'about': return <AboutPage />;
      case 'contact': return <ContactPage />;
      case 'home':
      default: return <HomePage />;
    }
  };

  return (
    <div className={`min-h-screen ${THEME.colors.bg} ${THEME.colors.textMain} selection:bg-teal-500/30 selection:text-teal-200 overflow-x-hidden`}>
      {/* FONTS INJECTION */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Space+Grotesk:wght@300;400;600&display=swap');
        
        .clip-path-glitch-1 {
          clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
          transform: translate(-2px, -2px);
        }
        .clip-path-glitch-2 {
          clip-path: polygon(0 80%, 100% 20%, 100% 100%, 0 100%);
          transform: translate(2px, 2px);
        }
      `}</style>

      {/* FIXED NAVIGATION */}
      <Navigation activeRoute={activeRoute} />

      {/* MAIN CONTENT AREA */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRoute}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* GLOBAL BACKGROUND NOISE/GRID */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5" />
      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 via-purple-500 to-orange-500 z-50 shadow-[0_0_20px_rgba(45,212,191,0.5)]" />
    </div>
  );
}