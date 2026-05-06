import { motion } from 'motion/react';
import { Brain, Sparkles, Database, Network, ChevronRight, Flame, PenTool, Globe, Infinity, BookOpen } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col relative text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="atmosphere" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 max-w-7xl mx-auto w-full px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-semibold text-xl tracking-tight">Shadow Brain</span>
        </div>
        <a 
          href="#waitlist" 
          className="text-sm font-medium hover:text-white/80 transition-colors bg-white/10 hover:bg-white/15 px-5 py-2.5 rounded-full border border-white/10"
        >
          Join Waitlist
        </a>
      </nav>

      {/* Hero Section with Timeline */}
      <main className="flex-1 flex flex-col items-center justify-start relative z-10 px-6 py-12 sm:py-24">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-16 sm:mb-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span className="text-xs font-medium text-white/80 uppercase tracking-widest">The Evolution of Memory</span>
          </div>
          
          <h1 className="font-display text-5xl sm:text-7xl font-bold tracking-tight leading-[1.1] mb-12">
            We have always sought to <br className="hidden sm:block" />
            <span className="text-white/50">preserve our minds.</span>
          </h1>

          {/* Evolution Image Placeholder */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-full max-w-3xl mx-auto relative rounded-3xl overflow-hidden glass-panel aspect-[21/9] border-white/10"
          >
            {/* Replace this with the actual generated or custom image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-violet-900/30 to-sky-900/30 flex flex-col items-center justify-center p-8 text-center text-white/50">
               <Globe className="w-16 h-16 text-violet-400/50 mb-4" />
               <p className="font-mono text-sm uppercase tracking-widest">Evolution to Digital Human Image</p>
               <p className="text-xs mt-2 max-w-sm">Image generation hit a temporary quota limit. Drop your custom asset here.</p>
            </div>
            
            {/* Stylized lighting effects behind the image placeholder */}
            <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-violet-500/30 rounded-full blur-[80px] -translate-y-1/2" />
            <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-sky-500/30 rounded-full blur-[80px] -translate-y-1/2" />
          </motion.div>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-2xl w-full mx-auto relative px-2 sm:px-0">
          
          {/* Past Eras */}
          <div className="relative mb-20 sm:mb-24">
            {/* Timeline Line */}
            <div className="absolute left-6 sm:left-12 top-4 bottom-[-80px] w-px bg-gradient-to-b from-transparent via-white/20 to-violet-500/80 -translate-x-1/2 shadow-[0_0_15px_rgba(124,58,237,0.5)]" />

            <div className="space-y-12 sm:space-y-16">
              {timeline.map((step, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className="relative pl-16 sm:pl-28"
                >
                  <div className="absolute left-6 sm:left-12 top-1 -translate-x-1/2 w-8 h-8 rounded-full border border-white/20 bg-[#030303] flex items-center justify-center z-10 shadow-[0_0_10px_rgba(0,0,0,0.8)]">
                    {step.icon}
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-mono text-white/40 mb-1.5">{step.year}</div>
                    <h3 className="text-lg sm:text-xl font-display font-medium text-white/90 mb-2">{step.title}</h3>
                    <p className="text-sm sm:text-base text-white/50 leading-relaxed max-w-sm">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Today / Climax */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-20"
          >
            <div className="glass-panel p-8 sm:p-12 border-violet-500/30 bg-violet-950/20 relative overflow-visible text-center rounded-3xl shadow-[0_0_40px_rgba(124,58,237,0.1)]">
              <div className="absolute inset-0 bg-gradient-to-b from-violet-500/5 to-transparent pointer-events-none rounded-3xl" />
              
              {/* Overlapping Infinity Icon that connects to the timeline line */}
              <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-violet-600/20 border border-violet-500/50 flex items-center justify-center shadow-[0_0_40px_rgba(124,58,237,0.5)] backdrop-blur-md z-30">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                  <Infinity className="w-6 h-6 text-violet-400" />
                </div>
              </div>

              <div className="pt-8">
                <div className="text-sm font-mono text-violet-400 mb-3 font-bold tracking-widest uppercase">Today</div>
                <h2 className="font-display text-3xl sm:text-5xl font-bold mb-6 tracking-tight text-white drop-shadow-sm">
                  Digital Immortality.
                </h2>
                <p className="text-lg sm:text-xl text-white/70 mb-10 leading-relaxed max-w-xl mx-auto font-light">
                  From this moment onward, every human can become digitally immortal. Shadow Brain maps your memories, formatting them into an intelligent extension of yourself that lives forever.
                </p>
                
                <form id="waitlist" className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                  <input 
                    type="email" 
                    placeholder="Enter your email address" 
                    className="w-full bg-black/60 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:ring-2 focus:ring-violet-500/60 transition-all text-white placeholder:text-white/40 shadow-inner"
                    required
                  />
                  <button 
                    type="submit" 
                    className="w-full sm:w-auto bg-white text-black hover:bg-white/90 px-8 py-4 rounded-full font-medium transition-colors flex items-center justify-center gap-2 whitespace-nowrap shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)]"
                  >
                    Join Waitlist
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Features Grid */}
      <section className="relative z-10 max-w-7xl mx-auto w-full px-6 py-24 sm:py-32">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">How it works</h2>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">Building the infrastructure for the first true second brain.</p>
        </div>
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="grid sm:grid-cols-3 gap-6 sm:gap-8 lg:gap-12"
        >
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: idx * 0.2 }}
              className="glass-panel p-8 sm:p-10 flex flex-col border border-white/5 bg-white/[0.02]"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-inner">
                {feature.icon}
              </div>
              <h3 className="text-xl font-display font-semibold mb-4 text-white/90">{feature.title}</h3>
              <p className="text-white/50 leading-relaxed flex-1">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 max-w-7xl mx-auto w-full px-6 py-12 border-t border-white/10 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
            <Brain className="w-4 h-4 text-white/40" />
          </div>
          <span className="font-display font-medium text-white/40">Shadow Brain</span>
        </div>
        <p className="text-white/30 text-sm">
          © {new Date().getFullYear()} Shadow Brain Inc. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

const timeline = [
  {
    year: "300,000 BCE",
    title: "The Spark of Consciousness",
    description: "Homo sapiens emerge. Abstract thought, storytelling, and shared imagination begin.",
    icon: <Flame className="w-4 h-4 text-orange-400" />
  },
  {
    year: "3,200 BCE",
    title: "The Recorded Memory",
    description: "Written language allows us to preserve thoughts beyond a single human lifetime.",
    icon: <PenTool className="w-4 h-4 text-amber-400" />
  },
  {
    year: "1440 CE",
    title: "Mass Distribution",
    description: "The printing press democratizes human knowledge across the globe.",
    icon: <BookOpen className="w-4 h-4 text-emerald-400" />
  },
  {
    year: "1989 CE",
    title: "The Global Network",
    description: "The World Wide Web connects all human information in a completely instant, searchable format.",
    icon: <Globe className="w-4 h-4 text-blue-400" />
  }
];

const features = [
  {
    icon: <Database className="w-5 h-5 text-violet-400" />,
    title: "Aggregate Everything",
    description: "Connect your notes, emails, reading history, and interactions. We ingest the context of your entire life securely to build your knowledge base."
  },
  {
    icon: <Sparkles className="w-5 h-5 text-sky-400" />,
    title: "The LLM Harness",
    description: "Instead of talking to a generic AI, you talk to an entity that understands your context, memories, and opinions. A true second brain."
  },
  {
    icon: <Network className="w-5 h-5 text-emerald-400" />,
    title: "Always Learning",
    description: "Your Shadow Brain updates in real-time as you live, read, and write, ensuring your digital counterpart is intimately synced with your current self."
  }
];
