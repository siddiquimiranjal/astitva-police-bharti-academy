import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Award, 
  BookOpen, 
  User, 
  Activity, 
  TrendingUp, 
  CheckCircle2, 
  AlertTriangle,
  Menu,
  X,
  Target,
  LayoutDashboard,
  Clock,
  Waves,
  Zap,
  Globe,
  Dna
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Logo = ({ light = false, scrolled = false }: { light?: boolean, scrolled?: boolean }) => (
  <div className="flex items-center gap-4 group cursor-pointer">
    <div className={`transition-all duration-300 flex items-center justify-center overflow-hidden group-hover:scale-105 ${scrolled ? 'w-20 h-20 md:w-24 md:h-24' : 'w-28 h-28 md:w-36 md:h-36'}`}>
      <img 
        src="/logo.png-removebg-preview.png" 
        alt="Astitva Academy Logo" 
        className="w-full h-full object-contain"
        onError={(e) => {
          // Simulated fallback matching the "Professional Polish" design
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
          const parent = target.parentElement;
          if (parent) {
            parent.innerHTML = `
              <svg viewBox="0 0 100 100" class="w-full h-full fill-[#1a237e]">
                <path d="M50 5 L85 20 V50 C85 75 50 95 50 95 C50 95 15 75 15 50 V20 L50 5 Z" />
                <text x="50%" y="65%" text-anchor="middle" fill="white" font-weight="bold" font-size="35">A</text>
              </svg>
            `;
          }
        }}
      />
    </div>
    <div className="flex flex-col">
      <h1 className={`font-bold transition-all duration-300 tracking-tight uppercase leading-none ${scrolled ? 'text-xl md:text-2xl' : 'text-2xl md:text-3xl'} ${light ? 'text-police-navy' : 'text-white'}`}>
        ASTITVA ABHYASIKA <span className="text-police-saffron">& PHYSICAL ACADEMY</span>
      </h1>
      <p className={`transition-all duration-300 tracking-[0.2em] font-semibold uppercase ${scrolled ? 'text-[10px]' : 'text-xs'} ${light ? 'text-slate-400' : 'text-white/60'}`}>MEHKAR | POLICE BHARTI TRAINING</p>
    </div>
  </div>
);

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Abhyasika', href: '#facilities' },
    { name: 'Physical', href: '#training' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Hostel', href: '#hostel' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-police-navy border-b-4 border-police-saffron py-1 shadow-xl' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Logo scrolled={isScrolled} />
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="text-white/80 hover:text-police-saffron font-medium transition-colors">
              {link.name}
            </a>
          ))}
          <a href="#contact" className="bg-police-saffron text-white px-6 py-2.5 rounded-full font-bold hover:scale-105 active:scale-95 transition-all shadow-lg shadow-police-saffron/20">
            Admission Open
          </a>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-police-navy border-t border-white/10 p-6 flex flex-col gap-4 md:hidden shadow-2xl"
          >
            {navLinks.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="text-white text-lg font-medium hover:text-police-saffron"
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" className="bg-police-saffron text-white text-center py-4 rounded-xl font-bold shadow-xl">
              Admission Open
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ primary, secondary, light = false }: { primary: string, secondary: string, light?: boolean }) => (
  <div className="mb-12 text-center">
    <span className={`text-sm font-bold uppercase tracking-[0.2em] mb-2 block ${light ? 'text-police-saffron' : 'text-police-saffron'}`}>
      {secondary}
    </span>
    <h2 className={`text-4xl md:text-5xl font-marathi ${light ? 'text-white' : 'text-police-navy'}`}>
      {primary}
    </h2>
    <div className={`h-1.5 w-24 mx-auto mt-6 rounded-full ${light ? 'bg-white/20' : 'bg-police-navy/10'}`}>
      <div className="h-full w-12 bg-police-saffron rounded-full"></div>
    </div>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <header className="relative">
        <Nav />
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-start overflow-hidden pt-32 md:pt-40">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-police-navy via-police-navy/70 to-transparent z-10"></div>
          {/* Using a placeholder high-res training background */}
          <img 
            src="/police_1.jpg" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
            alt="Academy Training"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1594911772124-d1a999cb0070?auto=format&fit=crop&q=80&w=2000';
            }}
          />
        </div>

        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 text-left px-6 md:px-24 max-w-7xl w-full"
        >
          <div className="mb-6 flex">
            <span className="bg-police-saffron text-white px-4 py-1.5 text-xs font-bold rounded uppercase tracking-[0.2em] shadow-lg inline-flex items-center gap-2">
              <ShieldCheck size={14} /> Mission Khaki 2026
            </span>
          </div>
          <h1 className="text-5xl md:text-8xl text-white font-marathi leading-[0.9] mb-8 drop-shadow-2xl font-black italic">
            "पढना भी तुम्हे है,<br/><span className="text-police-saffron">लढणा भी तुम्हे है"</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-10 font-marathi max-w-2xl leading-relaxed border-l-4 border-police-saffron pl-6 italic">
            ही लढाई स्वतःशी आहे, हे समजणे देखील तुम्हालाच आहे. पोलीस भरतीसाठी संपूर्ण फिजिकल आणि अभ्यासाचे खात्रीशीर मार्गदर्शन.
          </p>
          <div className="flex flex-col sm:flex-row gap-5">
            <a href="#contact" className="px-10 py-5 bg-police-saffron text-white rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-police-saffron/40 flex items-center justify-center gap-2">
              Admission Open <Target size={20} />
            </a>
            <a href="#contact" className="px-10 py-5 bg-white/10 text-white border border-white/20 rounded-2xl font-bold text-xl backdrop-blur-md hover:bg-white/20 transition-all flex items-center justify-center gap-2">
              Contact Now <Phone size={20} />
            </a>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/30"
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
            <div className="w-1 h-3 bg-white/40 rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white py-12 border-y border-slate-200 relative z-30 -mt-20 max-w-6xl mx-auto rounded-3xl shadow-xl px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: '500+ Trusted Students', icon: <User className="text-police-navy" /> },
            { label: 'Result-Oriented Training', icon: <TrendingUp className="text-police-navy" /> },
            { label: 'Dedicated Training Ground', icon: <Activity className="text-police-navy" /> },
            { label: 'Expert Police Coaches', icon: <Award className="text-police-navy" /> },
          ].map((badge, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center gap-3"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-1 group hover:bg-police-navy transition-colors">
                {badge.icon}
              </div>
              <span className="text-police-navy font-bold text-sm uppercase tracking-tight leading-tight">{badge.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us - Bento Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <SectionHeading primary="आम्हालाच का निवडावे?" secondary="Why Choose Us" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          <div className="premium-card flex flex-col justify-center items-center text-center">
            <div className="w-20 h-20 bg-police-saffron/10 rounded-full flex items-center justify-center mb-4">
              <BookOpen className="text-police-saffron" size={32} />
            </div>
            <h3 className="text-2xl text-police-navy mb-2">लेखी परीक्षा सराव</h3>
            <p className="text-slate-500 font-marathi">दररोज सराव चाचण्या आणि सखोल विश्लेषणासह संपूर्ण लेखी परीक्षा तयारी.</p>
          </div>

          <div className="premium-card flex flex-col justify-center">
            <LayoutDashboard className="text-police-navy mb-4" size={32} />
            <h3 className="text-2xl text-police-navy mb-2">शिस्तबद्ध दिनचर्या</h3>
            <p className="text-slate-500 font-marathi">सकाळपासून संध्याकाळपर्यंत व्यायामापासून अभ्यासापर्यंत शिस्तबद्ध नियोजन.</p>
          </div>

          <div className="premium-card flex flex-col justify-center border-l-8 border-l-police-saffron">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="text-police-saffron shrink-0 mt-1" size={32} />
              <div>
                <h3 className="text-2xl text-police-navy mb-2">मैदानी + लेखी खात्रीशीर निकाल</h3>
                <p className="text-slate-500 font-marathi text-lg">फक्त शारीरिकच नाही तर मानसिक आणि शैक्षणिक दृष्ट्या सक्षम बनवणे हेच आमचे उद्दिष्ट आहे.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Director Identity Section */}
      <section id="director" className="bg-slate-50 py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="w-full md:w-1/2 relative"
          >
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-police-saffron opacity-20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-police-navy opacity-10 rounded-full blur-3xl"></div>
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] md:aspect-square">
              <img 
                src="/umesh_pawar.jpeg" 
                alt="Director Umesh Pawar"
                className="w-full h-full object-cover transition-all duration-700"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000';
                }}
              />
            </div>
          </motion.div>
          
          <div className="w-full md:w-1/2">
            <span className="text-police-saffron font-bold text-sm tracking-widest uppercase mb-4 block">Director & Mentor</span>
            <h2 className="text-5xl text-police-navy font-marathi mb-6">उमेश पवार (Umesh Pawar)</h2>
            <p className="text-xl text-slate-700 font-marathi italic mb-8 leading-relaxed">
              "मेहनत कधीच वाया जात नाही. प्रामाणिक सराव आणि योग्य मार्गदर्शनाच्या बळावर कोणताही विद्यार्थी पोलीस दलाचे स्वप्न साकार करू शकतो."
            </p>
            <div className="space-y-6">
              {[
                { title: 'Dedicated Guidance', desc: 'प्रत्येक विद्यार्थ्यावर वैयक्तिक रित्या लक्ष.' },
                { title: 'Disciplined Leadership', desc: 'कडक शिस्त आणि उत्तम चारित्र्य निर्माण.' },
                { title: 'Result Proven', desc: 'अनेक विद्यार्थ्यांची यशस्वी निवड.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-police-navy/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="text-police-navy" size={18} />
                  </div>
                  <div>
                    <h4 className="text-xl text-police-navy font-marathi">{item.title}</h4>
                    <p className="text-slate-500 font-marathi">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Training Modules */}
      <section id="training" className="py-24 px-6 max-w-7xl mx-auto">
        <SectionHeading primary="प्रशिक्षण विभाग" secondary="Training Modules" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: 'मैदान सराव', sub: 'Running & Ground', icon: <Activity />, items: ['सराव चाचणी', 'स्टॅमिना बिल्डिंग', '१६०० / ८०० मीटर', 'गोळाफेक'] },
            { title: 'लेखी परीक्षा', sub: 'Written Prep', icon: <BookOpen />, items: ['अंकगणित / बुद्धिमत्ता', 'मराठी व्याकरण', 'सामान्य ज्ञान', 'चालू घडामोडी'] },
            { title: 'मुलाखत मार्गदर्शन', sub: 'Interview Guidance', icon: <User />, items: ['व्यक्तिमत्व विकास', 'बोलण्याची कौशल्ये', 'आत्मविश्वास', 'सराव मुलाखत'] },
            { title: 'शिस्तबद्ध जीवन', sub: 'Daily Routine', icon: <Clock />, items: ['वेळेचं नियोजन', 'आहार तज्ञ मार्गदर्शन', 'योगासन व ध्यान', 'सांघिक कार्य'] },
          ].map((module, i) => (
            <div key={i} className="premium-card group">
              <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-police-navy group-hover:text-white transition-all text-police-navy">
                {module.icon}
              </div>
              <h3 className="text-2xl text-police-navy mb-1">{module.title}</h3>
              <p className="text-police-saffron text-xs font-bold uppercase tracking-widest mb-4">{module.sub}</p>
              <ul className="space-y-3">
                {module.items.map((item, j) => (
                  <li key={j} className="flex items-center gap-2 text-slate-600 font-marathi text-base">
                    <div className="w-1 h-1 bg-police-saffron rounded-full"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Facilities Grid */}
      <section id="facilities" className="bg-police-navy py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading primary="आमच्या सुविधा" secondary="Our Facilities" light />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Study Hall', icon: <BookOpen /> },
              { label: 'Hostel Facility', icon: <MapPin /> },
              { label: 'CCTV Security', icon: <ShieldCheck /> },
              { label: 'Natural Ground', icon: <Waves /> },
              { label: 'RO Water', icon: <Zap /> },
              { label: 'WiFi Support', icon: <Globe /> },
              { label: 'Library', icon: <LayoutDashboard /> },
              { label: 'Diet Planning', icon: <Dna /> },
            ].map((facility, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center gap-4 text-center hover:bg-white/10 transition-all cursor-default">
                <div className="text-police-saffron">{facility.icon}</div>
                <span className="text-white font-marathi text-lg">{facility.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Celebrations & Gallery */}
      <section id="gallery" className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading primary="यशस्वी बॅच आणि सेलिब्रेशन" secondary="Success Celebrations" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative rounded-[40px] overflow-hidden shadow-2xl h-[400px] md:h-[600px] group"
            >
              <img 
                src="/celebrate_1.jpeg" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                alt="Group Celebration"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=1200';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-police-navy/90 via-transparent to-transparent flex flex-col justify-end p-10">
                <span className="text-police-saffron font-bold text-sm tracking-widest mb-2">MEGA SELECTION 2026</span>
                <h3 className="text-white text-3xl font-marathi">"विजयाचा जल्लोष - अस्तित्व अकॅडमी"</h3>
                <p className="text-white/70 mt-2 font-marathi">आमच्या यशस्वी विद्यार्थ्यांचा सत्कार सोहळा...</p>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 gap-6">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="relative rounded-[40px] overflow-hidden shadow-xl h-[190px] md:h-[285px] group"
              >
                <img 
                  src="/celebrate_2.jpeg" 
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  alt="Training Group"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523247530039-2646e27ec9f4?auto=format&fit=crop&q=80&w=800';
                  }}
                />
                <div className="absolute inset-0 bg-police-navy/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <p className="text-white font-marathi text-2xl font-bold">मैदान सराव टीम</p>
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="relative rounded-[40px] overflow-hidden shadow-xl h-[190px] md:h-[285px] group"
              >
                <img 
                  src="/celebrate_3.jpeg" 
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  alt="Study Group"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800';
                  }}
                />
                <div className="absolute inset-0 bg-police-navy/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <p className="text-white font-marathi text-2xl font-bold">अभ्याविका बॅच</p>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-4 gap-4 space-y-4">
            {[
              { url: '/celebrate_4.jpeg', title: 'Director Guidance' },
              { url: '/celebrate_5.jpeg', title: 'Morning Drills' },
              { url: '/celebrate_6.jpeg', title: 'Group Exercise' },
              { url: '/celebrate_7.jpeg', title: 'Success Team' },
              { url: '/celebrate_8.jpeg', title: 'Training Session' },
              { url: '/celebrate_9.jpeg', title: 'Success Celebration' },
              { url: '/celebrate_10.jpeg', title: 'Academy Joy' },
            ].map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative group rounded-3xl overflow-hidden shadow-md border-2 border-white"
              >
                <img 
                  src={img.url} 
                  alt={img.title}
                  className="w-full h-full object-cover grayscale-0 group-hover:grayscale transition-all duration-300"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-${1517836357463 + i}-d25dfeac3438?auto=format&fit=crop&q=80&w=800`;
                  }}
                />
                <div className="absolute inset-0 bg-police-navy/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-6">
                  <p className="text-white font-marathi text-lg font-bold text-center">{img.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 p-8 bg-police-navy rounded-[40px] text-center relative overflow-hidden">
             <div className="absolute inset-0 bg-police-saffron/10 opacity-20"></div>
             <p className="text-white font-marathi text-3xl relative z-10 leading-snug">
               "एकीचे बळ आणि मेहनतीचे फळ...<br/>
               <span className="text-police-saffron">अस्तित्व अकॅडमी, मेहेकर - यशाची परंपरा!"</span>
             </p>
          </div>
        </div>
      </section>


      {/* Warning Section */}
      <section className="py-12 bg-white px-6">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          className="max-w-7xl mx-auto bg-police-saffron border-4 border-police-navy p-8 md:p-12 rounded-[40px] flex flex-col md:flex-row items-center gap-8 shadow-2xl relative overflow-hidden"
        >
          {/* Warning Icon Overlay */}
          <AlertTriangle size={200} className="absolute -right-10 -bottom-10 text-police-navy/10" />
          
          <div className="w-24 h-24 bg-police-navy rounded-full flex items-center justify-center shrink-0">
            <AlertTriangle className="text-police-saffron" size={48} />
          </div>
          <div className="flex-1 text-center md:text-left relative z-10">
            <h2 className="text-3xl md:text-5xl text-police-navy font-bold leading-tight mb-4">
              थापा मारणाऱ्यांपासून सावध रहा!
            </h2>
            <p className="text-police-navy/80 text-xl md:text-2xl font-marathi font-medium">
              पोलीस भरतीमध्ये शॉर्टकट नसतो, फक्त सराव आणि मेहनत महत्वाची. चुकीच्या आश्वासनांना बळी पडू नका.
            </p>
          </div>
          <a href="#contact" className="bg-police-navy text-white px-10 py-5 rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-xl relative z-10 shrink-0">
            Join Real Prep
          </a>
        </motion.div>
      </section>

      {/* Physical Training Detail */}
      <section id="training" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2 space-y-8">
            <h2 className="text-5xl text-police-navy font-marathi leading-tight">फिजिकल अकॅडमीची <span className="text-police-saffron">वैशिष्ट्ये</span></h2>
            <p className="text-xl text-slate-600 font-marathi leading-relaxed">
              ग्राउंड च्या प्रत्येक झालेल्या इजा पासून समोर गेलेला अनुभवी व यशस्वी कोच. आम्ही फक्त धावायला शिकवत नाही, तर प्रत्येक इव्हेंटवर वर्चस्व मिळवायला शिकवतो.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                '६-डे रनिंग प्रोग्राम',
                'बॉक्सिंग, कराटे व अ‍ॅथलीट',
                'कोच स्वतः मुलांसोबत प्रॅक्टिस करतात',
                'प्रॅक्टिस पासून डाएट पर्यंत माहिती',
                'गोळाफेक व आऊटडोअर वर्कआउट',
                'शारीरिक व्यायाम व आहार मार्गदर्शन',
                'अनुभवी आणि यशस्वी कोच',
                'नियमित प्रॅक्टिस टेस्ट'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <CheckCircle2 className="text-police-saffron" size={20} />
                  <span className="font-marathi font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <div className="rounded-3xl overflow-hidden h-[300px] shadow-lg group">
                <img src="/running.webp" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Running Training" />
              </div>
              <div className="rounded-3xl overflow-hidden h-[200px] shadow-lg relative group">
                <img src="/long_jump.jpg" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Long Jump" />
                <div className="absolute inset-0 bg-police-navy/60 flex items-center justify-center p-8">
                  <span className="text-white font-marathi text-3xl text-center font-bold">१००% निकाल<br/>देणारी संस्था</span>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-3xl overflow-hidden h-[200px] shadow-lg relative group">
                <img src="/Police-recruitment-a_d.jpg" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Police Recruitment" />
                <div className="absolute inset-0 bg-gradient-to-t from-police-navy/60 to-transparent flex items-end p-6">
                  <p className="text-white font-marathi text-xl font-bold">पोलीस भरती तयारी</p>
                </div>
              </div>
              <div className="rounded-3xl overflow-hidden h-[300px] shadow-lg relative group">
                <img src="/golafek_1.jfif" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Gola Fek Training" />
                <div className="absolute inset-0 bg-gradient-to-t from-police-navy/60 to-transparent flex items-end p-6">
                  <p className="text-white font-marathi text-2xl font-bold">गोळाफेक सराव</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Written Exam Preparation Section */}
      <section id="written-prep" className="py-24 px-6 max-w-7xl mx-auto border-t border-slate-100">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-6">
            <h2 className="text-5xl text-police-navy font-marathi leading-tight">लेखी परीक्षा <span className="text-police-saffron">सराव व मार्गदर्शन</span></h2>
            <p className="text-2xl text-police-navy font-marathi leading-relaxed font-bold">
              "दररोज सराव चाचण्या आणि सखोल विश्लेषणासह संपूर्ण लेखी परीक्षा तयारी."
            </p>
            <p className="text-xl text-slate-500 font-marathi leading-relaxed max-w-3xl mx-auto">
              केवळ शारीरिक ताकद पुरेशी नाही, तर मानसिक आणि शैक्षणिक तयारी देखील तितकीच महत्त्वाची आहे. आम्ही प्रत्येक विषयाची सखोल आणि शास्त्रशुद्ध तयारी करून घेतो.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
            {[
              'अंकगणित व बुद्धिमत्ता विशेष बॅच',
              'मराठी व्याकरण सखोल अभ्यास',
              'सामान्य ज्ञान (GK) दररोज सराव',
              'चालू घडामोडींच्या साप्ताहिक टेस्ट',
              'पोलीस भरती स्पेशल सराव प्रश्नपत्रिका',
              'तज्ञांकडून वैयक्तिक शंका निरसन',
              'अभ्यासिकेची २४ तास सोय',
              'महत्वाच्या नोट्स व शॉर्टकट्स'
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-police-saffron transition-all group">
                <CheckCircle2 className="text-police-navy group-hover:text-police-saffron transition-colors" size={24} />
                <span className="font-marathi font-bold text-lg text-police-navy">{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-12 flex flex-wrap justify-center gap-12 border-t border-slate-100">
             <div className="flex flex-col items-center gap-3">
               <BookOpen className="text-police-saffron mb-2" size={40} />
               <span className="font-marathi font-bold text-police-navy text-xl uppercase tracking-tight">डिजिटल अभ्यासक्रम</span>
             </div>
             <div className="flex flex-col items-center gap-3">
               <Target className="text-police-saffron mb-2" size={40} />
               <span className="font-marathi font-bold text-police-navy text-xl uppercase tracking-tight">नियमित टेस्ट</span>
             </div>
             <div className="flex flex-col items-center gap-3">
               <TrendingUp className="text-police-saffron mb-2" size={40} />
               <span className="font-marathi font-bold text-police-navy text-xl uppercase tracking-tight">खात्रीशीर निकाल</span>
             </div>
          </div>
        </div>
      </section>

      {/* Hostel Section Added from Image */}
      <section id="hostel" className="py-24 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto bg-white rounded-[40px] shadow-2xl p-8 md:p-16 flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-2/5">
            <div className="bg-fuchsia-600 text-white rounded-3xl p-10 shadow-xl">
               <h3 className="text-3xl font-marathi mb-6">रहिवासी अभ्यासिकेची सोय</h3>
               <ul className="space-y-6">
                 <li className="flex gap-4">
                    <span className="bg-white/20 w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</span>
                    <p className="font-marathi text-lg">अभ्यासाला जास्त वेळ कसा देता येईल, या हेतूने रहिवासी व्यवस्था</p>
                 </li>
                 <li className="flex gap-4">
                    <span className="bg-white/20 w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</span>
                    <p className="font-marathi text-lg">एक वेळ पाल्यांनी आवश्यक भेट द्यावी</p>
                 </li>
                 <li className="flex gap-4">
                    <span className="bg-white/20 w-8 h-8 rounded-full flex items-center justify-center shrink-0">3</span>
                    <p className="font-marathi text-lg">संतुलित जेवणाची उत्तम व्यवस्था</p>
                 </li>
               </ul>
            </div>
          </div>
          <div className="w-full md:w-3/5 space-y-6">
             <SectionHeading primary="अत्याधुनिक अभ्याविका" secondary="Library Facilities" />
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {[
                  'AC / Non-AC हॉल सुविधा',
                  'स्वच्छ, सुरक्षित आणि शांत हॉल',
                  'लॅपटॉप व मोबाईल चार्जिंग व्यवस्था',
                  'हायस्पीड वायफाय सुविधा',
                  'मुले-मुलींसाठी स्वतंत्र बैठक व्यवस्था',
                  'न्यूज पेपर / जेवणाची व्यवस्था',
                  'शुद्ध RO फिल्टर थंड पाणी',
                  'पर्सनॅलिटी डेव्हलपमेंट वर विशेष लक्ष',
                  'नोकरी करून शिकणाऱ्यांना विशेष सवलत'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-slate-700 font-marathi">
                    <div className="w-1.5 h-1.5 bg-police-saffron rounded-full"></div>
                    {item}
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* Successful Alumni Gallery */}
      <section id="results" className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <SectionHeading primary="यशस्वी विद्यार्थी (निकाल)" secondary="Wall of Fame" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'अमोल गाडेकर', post: 'लोहमार्ग पोलीस, मुंबई' },
              { name: 'संतोष पवार', post: 'औरंगाबाद कारागृह पोलीस' },
              { name: 'सचिन देशमुख', post: 'मुंबई रेल्वे पोलीस' },
              { name: 'आकाश जाधव', post: 'मुंबई पोलीस' },
              { name: 'राहुल मुकन', post: 'नागपूर पोलीस' },
              { name: 'सूर्यकांत खरात', post: 'SRPF - राज्य राखीव पोलीस' },
              { name: 'अनिकेत पवार', post: 'महाराष्ट्र पोलीस' },
              { name: 'तुषार काळे', post: 'मुंबई पोलीस' },
            ].map((student, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-100 flex flex-col items-center text-center group hover:bg-police-navy hover:text-white transition-all duration-300 shadow-sm"
              >
                <div className="w-20 h-20 bg-white rounded-full mb-4 flex items-center justify-center p-1 border-2 border-police-saffron shadow-md overflow-hidden group-hover:border-white">
                   <User size={40} className="text-police-navy" />
                </div>
                <h4 className="text-xl font-marathi font-bold mb-1 leading-tight">{student.name}</h4>
                <div className="h-0.5 w-8 bg-police-saffron my-2 rounded-full group-hover:bg-white"></div>
                <p className="text-sm font-marathi opacity-70">{student.post}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 bg-police-saffron/10 rounded-[30px] p-8 text-center border border-police-saffron/20 max-w-3xl mx-auto">
             <div className="flex justify-center gap-2 mb-4">
                {[1,2,3,4,5].map(s => <Award key={s} className="text-police-saffron" size={20} />)}
             </div>
             <p className="text-police-navy font-marathi text-2xl font-bold italic">
               "आणि अशे शेकडो विद्यार्थी जे आज सरकारी सेवेत कार्यरत आहेत..."
             </p>
             <p className="mt-4 text-slate-500 font-marathi">मेहेकर मधील सर्वाधिक रिझल्ट देणारी एकमेव विश्वसनीय अकॅडमी</p>
          </div>
        </div>
      </section>

      {/* Contact & Map Footer */}
      <section id="contact" className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-12">
            <SectionHeading primary="संपर्क साधा" secondary="Contact Us" />
            <div className="space-y-8">
              <motion.div whileHover={{ x: 10 }} className="flex gap-6 items-center">
                <div className="w-14 h-14 bg-police-navy rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="text-police-saffron" size={28} />
                </div>
                <div>
                  <h4 className="text-slate-400 text-sm font-bold uppercase tracking-widest">Address</h4>
                  <p className="text-police-navy text-xl font-marathi">क्रीडा संकुलाच्या जवळ, शिवनयन नगर, डोणगाव रोड, मेहेकर, बुलढाणा ४४३३०१</p>
                </div>
              </motion.div>
              
              <motion.div whileHover={{ x: 10 }} className="flex gap-6 items-center">
                <div className="w-14 h-14 bg-police-navy rounded-2xl flex items-center justify-center shrink-0">
                  <Phone className="text-police-saffron" size={28} />
                </div>
                <div>
                  <h4 className="text-slate-400 text-sm font-bold uppercase tracking-widest">Phone</h4>
                  <p className="text-police-navy text-xl font-marathi">+91 9657367222 / 9834623497</p>
                </div>
              </motion.div>
              
              <div className="pt-8">
                <button className="w-full p-6 bg-police-navy text-white rounded-3xl font-bold text-xl hover:bg-police-navy/90 transition-all shadow-2xl flex items-center justify-center gap-3">
                  Check Admission Dates <Clock size={20} />
                </button>
              </div>
            </div>
          </div>
          
          <div className="rounded-[40px] overflow-hidden border-8 border-white shadow-2xl relative h-[500px]">
             {/* Map Placeholder */}
             <div className="absolute inset-0 bg-slate-200 flex flex-col items-center justify-center p-12 text-center">
                <MapPin className="text-police-navy mb-4" size={64} />
                <h3 className="text-2xl text-police-navy font-bold mb-2">Visit Our Academy</h3>
                <p className="text-slate-600 mb-6 font-marathi">Shivnayan Nagar, Mehkar, Buldhana 443301</p>
                <a href={`https://www.google.com/maps/search/?api=1&query=Mehkar+Buldhana`} target="_blank" rel="noreferrer" className="bg-police-navy text-white px-8 py-3 rounded-full font-bold">
                  Open in Google Maps
                </a>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white text-slate-800 border-t border-slate-200 pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 mb-16 border-b border-slate-100 pb-16">
          <div className="max-w-md">
            <div className="mb-8">
              <Logo light />
            </div>
            <p className="text-slate-500 font-marathi text-lg leading-relaxed">
              अस्तित्व अकॅडमी मेहेकर - विद्यार्थ्यांमध्ये देशप्रेमाची भावना निर्माण करणे आणि त्यांना सक्षम अधिकारी बनवणे हेच आमचे ध्येय आहे.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-16">
            <div>
              <h4 className="font-bold text-police-saffron uppercase tracking-widest text-sm mb-8">Navigation</h4>
              <ul className="space-y-4">
                {['Home', 'Training', 'Director', 'Contact'].map(link => (
                  <li key={link}><a href="#" className="hover:text-police-saffron transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-police-saffron uppercase tracking-widest text-sm mb-8">Connect</h4>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-police-saffron transition-colors">Facebook</a></li>
                <li><a href="#" className="hover:text-police-saffron transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-police-saffron transition-colors">YouTube</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-white/30 text-sm gap-4">
          <p>© 2026 Astitva Academy Mehkar. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
